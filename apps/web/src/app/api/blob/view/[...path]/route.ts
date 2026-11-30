import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { get } from '@vercel/blob';
import { authOptions } from '@/app/api/auth/[...nextauth]/options';

export const dynamic = 'force-dynamic';

/**
 * Legacy serving route for the now-PUBLIC Vercel Blob store. New uploads hand out the blob's
 * own CDN URL, so nothing needs this route any more; it stays so values persisted while the
 * store was private keep resolving. The session check below no longer gates anything - the
 * same bytes are anonymously fetchable at the blob's public URL - so it is left only to keep
 * this route from being a convenient enumeration surface.
 */
export async function GET(_req: NextRequest, { params }: { params: { path: string[] } }) {
  const pathname = (params.path ?? []).join('/');

  // `branding/` holds only the admin-uploaded logo, which must load with no session (emails,
  // invoice PDFs, the public storefront); everything else requires a signed-in user.
  const isPublicBranding = pathname.startsWith('branding/');
  if (!isPublicBranding) {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    // Only the namespaces the upload route writes to are servable - anything else 404s so the
    // route cannot be used to probe the rest of the store. uploads/ is the legacy prefix.
    if (!pathname.startsWith('assets/') && !pathname.startsWith('uploads/')) {
      return NextResponse.json({ success: false, message: 'File not found' }, { status: 404 });
    }
  }

  try {
    const file = await get(pathname, { access: 'public' });

    if (!file || file.statusCode !== 200 || !file.stream) {
      return NextResponse.json({ success: false, message: 'File not found' }, { status: 404 });
    }

    return new Response(file.stream, {
      headers: {
        'Content-Type': file.blob?.contentType || 'application/octet-stream',
        'Content-Disposition': 'inline',
        // Filenames are timestamped and the store is public, so shared caches may keep them.
        'Cache-Control': 'public, max-age=86400',
      },
    });
  } catch (error: any) {
    console.error('Blob view error:', error);
    return NextResponse.json({ success: false, message: 'Failed to load file' }, { status: 500 });
  }
}
