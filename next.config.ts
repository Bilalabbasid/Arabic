import type { NextConfig } from 'next';
import { LEGACY_REDIRECTS } from './src/lib/legacy-urls';

/**
 * STATIC_EXPORT=1 builds plain HTML files into out/ for Cloudflare (see wrangler.jsonc).
 * Redirects, 410s and headers then come from out/_redirects, out/_headers and the Worker
 * in cloudflare/worker.ts instead of Next.js. Without it, the build is the usual Vercel one.
 */
const STATIC_EXPORT = process.env.STATIC_EXPORT === '1';

const vercelOnly: Pick<NextConfig, 'headers' | 'redirects'> = {
  async headers() {
    return [
      {
        // Keep *.vercel.app preview deployments out of search results.
        source: '/:path*',
        has: [{ type: 'host', value: '(?<preview>.*)\\.vercel\\.app' }],
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ];
  },
  async redirects() {
    return [
      {
        // Bare domain to the canonical www host (was done in middleware on every request).
        source: '/:path*',
        has: [{ type: 'host', value: 'lsayartk.com' }],
        destination: 'https://www.lsayartk.com/:path*',
        permanent: true,
      },
      ...LEGACY_REDIRECTS.map((r) => ({ ...r, permanent: true })),
    ];
  },
};

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  trailingSlash: false,
  ...(STATIC_EXPORT
    ? { output: 'export', images: { unoptimized: true } }
    : { images: { formats: ['image/avif', 'image/webp'] }, ...vercelOnly }),
};

export default nextConfig;
