import env from '../../config/env';
import prisma from '../../config/prisma';
import { sendEmail } from '../brevo.mailer';
import { fillPlaceholders, renderTemplate, renderTemplateContent } from '../templateRenderer';

// Every templated email carries the brand: logo, name, site link and year, in both
// placeholder casings the templates use. Shared with the admin editor's preview so
// what the editor shows is what the dispatcher sends. Branding lives on the store now;
// a caller that knows its store passes the storeCode, anything global falls back to the
// first active store. A lookup miss must never block a send, so it falls back silently.
export const emailBrandDefaults = async (storeCode?: string): Promise<Record<string, string>> => {
  const siteUrl = (env.APP_PUBLIC_URL || '').replace(/\/$/, '');
  const year = String(new Date().getFullYear());

  const store = await prisma.store
    .findFirst({
      where: storeCode ? { code: storeCode } : { isActive: true, NOT: { status: 'Trash' } },
      orderBy: { id: 'asc' },
      select: { siteName: true, storeLogo: true },
    })
    .catch(() => null);

  const appName = store?.siteName || env.APP_NAME;
  // An email client fetches with no session and no page context, so every image URL must be
  // absolute. CDN_BASE_URL wins when it is set - mail images then come off the CDN instead of
  // the app origin, which keeps them loading even while the app itself is redeploying. A store
  // logo already stored as a full URL (Cloudinary and the like) is left exactly as it is. The
  // fallback is a PNG rather than the AVIF the app uses: Outlook cannot render AVIF, and the
  // masthead shows it on a white chip so the dark wordmark stays legible.
  const cdnUrl = (env.CDN_BASE_URL || '').replace(/\/$/, '');
  const assetBase = cdnUrl || siteUrl;
  const storedLogo = store?.storeLogo;
  const logoUrl = storedLogo
    ? /^https?:\/\//i.test(storedLogo)
      ? storedLogo
      : `${assetBase}/${storedLogo.replace(/^\//, '')}`
    : `${assetBase}/logo-full.png`;

  return {
    appName,
    PlatformName: appName,
    siteUrl,
    WebsiteUrl: siteUrl,
    cdnUrl: assetBase,
    CdnUrl: assetBase,
    logoUrl,
    year,
    Year: year,
  };
};

interface SendEmailOptions {
  userId?: string;
  to: string;
  subject: string;
  html?: string;
  templateName?: string;
  templateData?: Record<string, any>;
}

// Sends via Brevo's SMTP relay (see ../nodemailer). Returns null on failure so callers
// (e.g. auth flows) are never blocked by a mail error — check server logs for details.
export const dispatchEmailAsync = async ({ userId, to, subject, html, templateName, templateData }: SendEmailOptions): Promise<any> => {
  try {
    let finalHtml = html;
    let finalSubject = subject;

    if (!finalHtml && templateName) {
      // Values the caller sends always win over the brand defaults.
      const variables = { ...(await emailBrandDefaults()), ...(templateData || {}) };

      // An admin-saved override (EmailTemplate row) replaces the file default - body and
      // subject both. A DB hiccup must never block the send, so a failed lookup falls back
      // to the file template.
      const override = await prisma.emailTemplate.findUnique({ where: { key: templateName } }).catch(() => null);
      if (override) {
        finalHtml = await renderTemplateContent(templateName, override.html, variables);
        if (override.subject) finalSubject = override.subject;
      } else {
        finalHtml = await renderTemplate(templateName, variables);
      }

      // A caller's own subject may carry placeholders too (the code in an OTP subject, the
      // store's own name), so both paths are filled from the same variable bag as the body.
      finalSubject = fillPlaceholders(finalSubject, variables);
    }
    if (!finalHtml) {
      throw new Error('Email HTML content is missing');
    }

    const emailResponse = await sendEmail(to, finalSubject, finalHtml);
    return emailResponse;
  } catch (error) {
    console.error('EMAIL DISPATCH FAILED:', error);
    return null;
  }
};
