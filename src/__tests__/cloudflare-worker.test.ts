import { describe, it, expect } from 'vitest';
import worker from '../../cloudflare/worker';
import { CALCULATOR_SLUGS, COUNTRY_CODES } from '@/lib/legacy-urls';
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

  it('301s country URLs without a country page to /calculators/{slug}', async () => {
    for (const [path, target] of [
      ['/bh/length-converter', '/calculators/length-converter'],
      ['/eg/gold-calculator', '/calculators/gold-calculator'],
      ['/km/ovulation-calculator/', '/calculators/ovulation-calculator'],
      ['/kw/end-of-service-reward', '/calculators/end-of-service-reward'],
      ['/ae/trip-cost', '/calculators/trip-cost'],
      ['/jo/fuel-cost', '/calculators/fuel-cost'],
    ]) {
      const res = await get(path);
      expect(res.status, path).toBe(301);
      expect(res.headers.get('Location')).toBe(`https://www.lsayartk.com${target}`);
    }
    // Country calculators and unknown countries are left alone.
    expect((await get('/sa/no-such-calculator')).status).toBe(404);
    expect((await get('/xx/length-converter')).status).toBe(404);
  });

  it('calculator slug list matches the calculator data', () => {
    const slugs = ALL_CALCULATORS.map((c) => c.slug).filter((s) => s !== 'car-fuel-cost').sort();
    expect([...CALCULATOR_SLUGS].sort()).toEqual(slugs);
    expect([...COUNTRY_CODES].sort()).toEqual(Object.keys(ALL_COUNTRIES_DATA).sort());
  });

  it('serves the site 404 page with a 404 status for anything else', async () => {
    const res = await get('/no-such-page');
    expect(res.status).toBe(404);
    expect(await res.text()).toBe('page:/404');
  });
});
