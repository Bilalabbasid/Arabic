/**
 * Old URLs from the Shopify store that used to live on this domain, and permanent redirects.
 * Shared by the Next.js middleware/config (Vercel) and the Cloudflare Worker + _redirects file,
 * so both hosts answer old links the same way. No Next.js imports here: the Worker bundles it.
 */
const GONE_EXACT_PATHS = new Set([
  '/cart',
  '/account',
  '/checkouts',
  '/policies',
  '/products',
  '/collections',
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
]);

const GONE_PREFIX_PATHS = [
  '/products/',
  '/collections/',
  '/cart/',
  '/account/',
  '/checkouts/',
  '/policies/',
];

export function isGonePath(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (GONE_EXACT_PATHS.has(normalized)) return true;
  return GONE_PREFIX_PATHS.some((prefix) => pathname.startsWith(prefix));
}

/**
 * Every calculator has one main page at /calculators/{slug}. Country versions exist only where the
 * country has verified rules; other /{country}/{slug} URLs (an older layout, still crawled, e.g.
 * /bh/length-converter, /kw/end-of-service-reward, /ae/trip-cost) get a 301 to the main page, as
 * they did on Vercel. Kept in sync with the calculator data by a test. 'car-fuel-cost' is left out:
 * _redirects already sends it to fuel-cost.
 */
export const CALCULATOR_SLUGS = [
  'bmi-calculator', 'calorie-calculator', 'car-affordability', 'car-depreciation', 'car-finance',
  'car-import-customs', 'date-difference', 'discount-calculator', 'electricity-bill', 'end-of-service-reward',
  'ev-vs-petrol', 'fuel-consumption-converter', 'fuel-cost', 'fuel-prices', 'gold-calculator', 'gpa-calculator',
  'hijri-age', 'hijri-converter', 'ideal-weight', 'lease-vs-buy', 'length-converter', 'loan-calculator',
  'net-salary', 'ovulation-calculator', 'percentage-calculator', 'pregnancy-calculator', 'ramadan-countdown',
  'time-converter', 'tire-size', 'traffic-fines', 'trip-cost', 'vat-calculator', 'vehicle-fees',
  'weighted-percentage', 'zakat-wealth',
];

export const COUNTRY_CODES = [
  'sa', 'ae', 'kw', 'qa', 'bh', 'om', 'eg', 'jo', 'lb', 'sy', 'iq',
  'ye', 'ps', 'sd', 'ma', 'dz', 'tn', 'ly', 'mr', 'so', 'dj', 'km',
];

/** Target for a /{country}/{calculator} URL that has no country page (the Worker runs only then), or null. */
export function countryCalculatorRedirect(pathname: string): string | null {
  const m = pathname.match(/^\/([a-z]{2})\/([a-z0-9-]+)\/?$/);
  if (!m || !COUNTRY_CODES.includes(m[1]) || !CALCULATOR_SLUGS.includes(m[2])) return null;
  return `/calculators/${m[2]}`;
}

export const GONE_HTML = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="utf-8">
  <title>الصفحة لم تعد متوفرة (410)</title>
  <meta name="robots" content="noindex, nofollow">
</head>
<body style="font-family: system-ui, -apple-system, sans-serif; text-align: center; padding: 48px 16px; direction: rtl;">
  <h1 style="font-size: 24px; color: #0f172a; margin-bottom: 12px;">هذه الصفحة لم تعد متوفرة (410 Gone)</h1>
  <p style="font-size: 16px; color: #475569; margin-bottom: 24px;">تم إيقاف هذا القسم نهائياً. يمكنك الانتقال إلى <a href="/calculators" style="color: #059669; font-weight: bold; text-decoration: underline;">دليل كافة الحاسبات</a>.</p>
</body>
</html>`;

/** Permanent (301/308) redirects for moved pages. `:name` placeholders work on both hosts. */
export const LEGACY_REDIRECTS: { source: string; destination: string }[] = [
  { source: '/pages/contact', destination: '/contact' },
  { source: '/pages/privacy', destination: '/privacy' },
  { source: '/pages/terms', destination: '/terms' },
  { source: '/pages/about', destination: '/about' },
  { source: '/calculators/car-fuel-cost', destination: '/calculators/fuel-cost' },
  { source: '/:country/car-fuel-cost', destination: '/:country/fuel-cost' },
  // Somali routes removed 2026-11-18: no official fuel prices, so the pages could not show
  // costs and stayed thin. Old links go to the Somalia hub.
  ...['mogadishu-afgooye', 'mogadishu-merca', 'mogadishu-jowhar', 'hargeisa-berbera', 'mogadishu-baidoa'].map((route) => ({
    source: `/so/trip-cost/${route}`,
    destination: '/so',
  })),
  // Comoros routes removed 2026-12-09: 0 Search Console impressions in 90 days. Old links go to
  // the trip calculator, where any route can still be costed (data: docs/seo-audit-2026-12).
  ...['moroni-mitsamiouli', 'moroni-foumbouni', 'moroni-mbeni', 'moroni-airport', 'mutsamudu-domoni'].map((route) => ({
    source: `/km/trip-cost/${route}`,
    destination: '/calculators/trip-cost',
  })),
];
