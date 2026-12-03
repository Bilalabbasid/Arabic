/**
 * Runs after `STATIC_EXPORT=1 next build`. Writes the files Cloudflare reads from out/:
 *  - _redirects: the same permanent redirects Next.js applies on Vercel (src/lib/legacy-urls.ts)
 *  - _headers: long caching for hashed assets, and content types for extension-less files
 * and deletes exported pages that a redirect replaces, so the old page can never be served.
 */
import fs from 'node:fs';
import path from 'node:path';
import { LEGACY_REDIRECTS } from '../src/lib/legacy-urls';

const OUT = path.join(process.cwd(), 'out');
if (!fs.existsSync(path.join(OUT, 'index.html'))) {
  throw new Error('out/index.html missing: run `STATIC_EXPORT=1 next build` first.');
}

fs.writeFileSync(
  path.join(OUT, '_redirects'),
  LEGACY_REDIRECTS.map((r) => `${r.source} ${r.destination} 301`).join('\n') + '\n',
);

fs.writeFileSync(
  path.join(OUT, '_headers'),
  [
    '/_next/static/*',
    '  Cache-Control: public, max-age=31536000, immutable',
    '/opengraph-image',
    '  Content-Type: image/png',
    '/manifest.webmanifest',
    '  Content-Type: application/manifest+json',
    '',
  ].join('\n'),
);

// Remove pages that sit behind a redirect (e.g. /sa/car-fuel-cost.html).
let removed = 0;
for (const { source } of LEGACY_REDIRECTS) {
  const parts = source.split('/').filter(Boolean);
  const dirs = parts.slice(0, -1).reduce<string[]>(
    (acc, part) =>
      acc.flatMap((d) =>
        part.startsWith(':')
          ? fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => path.join(d, e.name)) : []
          : [path.join(d, part)],
      ),
    [OUT],
  );
  for (const dir of dirs) {
    for (const ext of ['.html', '.txt']) {
      const file = path.join(dir, parts[parts.length - 1] + ext);
      if (fs.existsSync(file)) {
        fs.rmSync(file);
        removed++;
      }
    }
  }
}

console.log(`Cloudflare files written: ${LEGACY_REDIRECTS.length} redirects, _headers; ${removed} redirected page files removed.`);
