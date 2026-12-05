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
 * Calculators that are the same everywhere (countryMode UNIVERSAL) live only at /calculators/{slug}.
 * An older layout had /{country}/{slug} copies that Google still crawls (e.g. /bh/length-converter);
 * those get a 301 to the single page. Kept in sync with the calculator data by a test.
 */
export const UNIVERSAL_CALCULATOR_SLUGS = [
  'zakat-wealth', 'bmi-calculator', 'percentage-calculator', 'length-converter', 'time-converter',
  'fuel-consumption-converter', 'tire-size', 'car-depreciation', 'hijri-converter', 'hijri-age',
  'ramadan-countdown', 'gpa-calculator', 'weighted-percentage', 'discount-calculator', 'date-difference',
  'ideal-weight', 'pregnancy-calculator', 'calorie-calculator', 'ovulation-calculator', 'gold-calculator',
];

export const COUNTRY_CODES = [
  'sa', 'ae', 'kw', 'qa', 'bh', 'om', 'eg', 'jo', 'lb', 'sy', 'iq',
  'ye', 'ps', 'sd', 'ma', 'dz', 'tn', 'ly', 'mr', 'so', 'dj', 'km',
];

/** Target for an old /{country}/{universal-calculator} URL, or null. */
export function universalCalculatorRedirect(pathname: string): string | null {
  const m = pathname.match(/^\/([a-z]{2})\/([a-z0-9-]+)\/?$/);
  if (!m || !COUNTRY_CODES.includes(m[1]) || !UNIVERSAL_CALCULATOR_SLUGS.includes(m[2])) return null;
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
];
