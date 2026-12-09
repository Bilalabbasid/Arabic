/**
 * Cloudflare Worker for lsayartk.com. Static files in out/ are served directly by Cloudflare;
 * this code runs only when no file matches the URL (so it costs nothing on normal page views).
 * Retired Shopify URLs get 410 Gone, as the Next.js middleware did on Vercel; country URLs of calculators
 * that have no country page get a 301 to /calculators/{slug} (done here, not in _redirects, because
 * Cloudflare reads only about the first 100 rules of that file); anything else gets the site's
 * 404 page with a real 404 status.
 */
import { isGonePath, GONE_HTML, countryCalculatorRedirect } from '../src/lib/legacy-urls';

export interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (isGonePath(url.pathname)) {
      return new Response(GONE_HTML, {
        status: 410,
        headers: { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex, nofollow' },
      });
    }
    const target = countryCalculatorRedirect(url.pathname);
    if (target) return Response.redirect(new URL(target, url).toString(), 301);
    const page = await env.ASSETS.fetch(new Request(new URL('/404', url)));
    const headers = new Headers(page.headers);
    headers.set('Content-Type', 'text/html; charset=utf-8');
    return new Response(page.body, { status: 404, headers });
  },
};
