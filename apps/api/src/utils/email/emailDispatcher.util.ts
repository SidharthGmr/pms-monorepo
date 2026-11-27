import env from "../../config/env";
import prisma from "../../config/prisma";
import { sendEmail } from "../brevo.mailer";
import { fillPlaceholders, renderTemplate, renderTemplateContent } from "../templateRenderer";

// Every templated email carries the brand: logo, name, site link and year, in both
// placeholder casings the templates use. Shared with the admin editor's preview so
// what the editor shows is what the dispatcher sends. Branding lives on the store now;
// a caller that knows its store passes the storeCode, anything global falls back to the
// first active store. A lookup miss must never block a send, so it falls back silently.
export const emailBrandDefaults = async (storeCode?: string): Promise<Record<string, string>> => {
  const siteUrl = (env.APP_PUBLIC_URL || "").replace(/\/$/, "");
  const year = String(new Date().getFullYear());

  const store = await prisma.store
    .findFirst({
      where: storeCode ? { code: storeCode } : { isActive: true, NOT: { status: "Trash" } },
      orderBy: { id: "asc" },
      select: { siteName: true, storeLogo: true },
    })
    .catch(() => null);

  const appName = store?.siteName || env.APP_NAME;
  // An email client fetches with no session and no page context, so the logo must be absolute.
  const storedLogo = store?.storeLogo;
  // PNG rather than the AVIF the app uses: Outlook cannot render AVIF, and the masthead
  // shows it on a white chip so the dark wordmark stays legible.
  const logoUrl = storedLogo ? (/^https?:\/\//i.test(storedLogo) ? storedLogo : `${siteUrl}${storedLogo.startsWith("/") ? "" : "/"}${storedLogo}`) : `${siteUrl}/images/logo-full.png`;

  return {
    appName,
    PlatformName: appName,
    siteUrl,
    WebsiteUrl: siteUrl,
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
        if (override.subject) finalSubject = fillPlaceholders(override.subject, variables);
      } else {
        finalHtml = await renderTemplate(templateName, variables);
      }
    }
    if (!finalHtml) {
      throw new Error("Email HTML content is missing");
    }

    const emailResponse = await sendEmail(to, finalSubject, finalHtml);
    return emailResponse;
  } catch (error) {
    console.error("EMAIL DISPATCH FAILED:", error);
    return null;
  }
};
