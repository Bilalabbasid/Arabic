import { NextResponse, type NextRequest } from 'next/server';
import { SITE_URL, PRIMARY_HOST } from '@/lib/config';
import { isGonePath, GONE_HTML } from '@/lib/legacy-urls';

export { isGonePath };

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // 1. Return 410 Gone for retired Shopify and legacy store paths
  if (isGonePath(pathname)) {
    return new NextResponse(GONE_HTML, {
      status: 410,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    });
  }

  const host = (request.headers.get('host') || '').toLowerCase().split(':')[0];
  const search = request.nextUrl.search;

  const isLocal = host === 'localhost' || host === '127.0.0.1' || host.endsWith('.local');
  const isVercelPreview = host.endsWith('.vercel.app');

  // 2. Safety net: redirect any non-primary host to SITE_URL with 308 (except localhost/preview)
  if (!isLocal && !isVercelPreview && host && host !== PRIMARY_HOST) {
    const targetUrl = new URL(pathname + search, SITE_URL);
    return NextResponse.redirect(targetUrl, 308);
  }

  const response = NextResponse.next();

  // 3. On *.vercel.app preview deployments, protect from indexing
  if (isVercelPreview) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow');
  }

  return response;
}

// Run only on the retired shop paths. Running on every request (including Next.js link prefetches)
// counted every page view many times against Vercel's Hobby limits and got the deployment paused
// (Dec 2026). The host redirect and the preview noindex header now live in next.config.ts.
export const config = {
  matcher: [
    '/cart/:path*',
    '/account/:path*',
    '/checkouts/:path*',
    '/policies/:path*',
    '/products/:path*',
    '/collections/:path*',
    '/pages/faq',
    '/pages/shipping',
    '/pages/returns',
    '/pages/warranty',
    '/pages/track-order',
    '/pages/data-sharing-opt-out',
    '/sitemap_products_1.xml',
    '/sitemap_collections_1.xml',
    '/sitemap_pages_1.xml',
    '/sitemap_blogs_1.xml',
  ],
};
