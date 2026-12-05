import { describe, it, expect } from 'vitest';
import worker from '../../cloudflare/worker';
import { UNIVERSAL_CALCULATOR_SLUGS, COUNTRY_CODES } from '@/lib/legacy-urls';
import { ALL_CALCULATORS } from '@/data/calculators';
import { ALL_COUNTRIES_DATA } from '@/data/countries';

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

  it('301s old country copies of universal calculators to /calculators/{slug}', async () => {
    for (const [path, target] of [
      ['/bh/length-converter', '/calculators/length-converter'],
      ['/eg/gold-calculator', '/calculators/gold-calculator'],
      ['/km/ovulation-calculator/', '/calculators/ovulation-calculator'],
    ]) {
      const res = await get(path);
      expect(res.status, path).toBe(301);
      expect(res.headers.get('Location')).toBe(`https://www.lsayartk.com${target}`);
    }
    // Country calculators and unknown countries are left alone.
    expect((await get('/sa/no-such-calculator')).status).toBe(404);
    expect((await get('/xx/length-converter')).status).toBe(404);
  });

  it('universal slug list matches the calculator data', () => {
    const universal = ALL_CALCULATORS.filter((c) => c.countryMode === 'UNIVERSAL').map((c) => c.slug).sort();
    expect([...UNIVERSAL_CALCULATOR_SLUGS].sort()).toEqual(universal);
    expect([...COUNTRY_CODES].sort()).toEqual(Object.keys(ALL_COUNTRIES_DATA).sort());
  });

  it('serves the site 404 page with a 404 status for anything else', async () => {
    const res = await get('/no-such-page');
    expect(res.status).toBe(404);
    expect(await res.text()).toBe('page:/404');
  });
});
