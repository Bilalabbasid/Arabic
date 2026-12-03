import { describe, it, expect } from 'vitest';
import worker from '../../cloudflare/worker';

const assets = {
  async fetch(request: Request) {
    return new Response(`page:${new URL(request.url).pathname}`, { status: 200, headers: { 'Content-Type': 'text/html' } });
  },
};

const get = (path: string) => worker.fetch(new Request(`https://www.lsayartk.com${path}`), { ASSETS: assets });

describe('Cloudflare worker (runs only when no static file matches)', () => {
  it('returns 410 for retired Shopify URLs', async () => {
    for (const path of ['/cart', '/products/some-item', '/collections/all', '/pages/faq', '/sitemap_products_1.xml']) {
      const res = await get(path);
      expect(res.status, path).toBe(410);
      expect(res.headers.get('X-Robots-Tag')).toBe('noindex, nofollow');
    }
  });

  it('serves the site 404 page with a 404 status for anything else', async () => {
    const res = await get('/no-such-page');
    expect(res.status).toBe(404);
    expect(await res.text()).toBe('page:/404');
  });
});
