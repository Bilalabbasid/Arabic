/**
 * Tell Bing (and the other IndexNow engines: Yandex, Seznam, Naver) that pages changed.
 *
 *   npx tsx scripts/indexnow.ts --all                  every URL in the live sitemap
 *   npx tsx scripts/indexnow.ts /ae/fuel-cost /guides/x  specific paths or full URLs
 *
 * Run it after a deploy is live: the engines fetch the key file from the site to verify ownership.
 * Submit only pages that changed; resubmitting unchanged pages wastes the site's crawl budget.
 */
const HOST = 'www.lsayartk.com';
const ORIGIN = `https://${HOST}`;
const KEY = '365ca0e61dcb54ff49d2df861e5fe62c';
const KEY_LOCATION = `${ORIGIN}/${KEY}.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';

async function sitemapUrls(): Promise<string[]> {
  const xml = await (await fetch(`${ORIGIN}/sitemap.xml`)).text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

function toUrl(arg: string): string {
  const url = new URL(arg, ORIGIN);
  if (url.host !== HOST) throw new Error(`Not a ${HOST} URL: ${arg}`);
  return url.toString();
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length === 0) {
    console.error('Pass --all or one or more paths, e.g. /ae/fuel-cost');
    process.exit(1);
  }

  const keyRes = await fetch(KEY_LOCATION);
  const keyBody = (await keyRes.text()).trim();
  if (!keyRes.ok || keyBody !== KEY) {
    console.error(`Key file not live at ${KEY_LOCATION} (HTTP ${keyRes.status}). Deploy first.`);
    process.exit(1);
  }

  const urls = [...new Set(args.includes('--all') ? await sitemapUrls() : args.map(toUrl))];
  for (let i = 0; i < urls.length; i += 10_000) {
    const urlList = urls.slice(i, i + 10_000);
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList }),
    });
    // 200 = accepted, 202 = accepted while the key is still being verified.
    console.log(`IndexNow: HTTP ${res.status} for ${urlList.length} URL(s)`);
    if (res.status >= 300) {
      console.error(await res.text());
      process.exit(1);
    }
  }
}

main();
