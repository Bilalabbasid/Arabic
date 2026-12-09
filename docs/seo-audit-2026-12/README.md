# lsayartk.com SEO and AdSense-readiness audit, 9 December 2026

Full URL list with metrics and the proposed action for every page: [url-inventory.csv](url-inventory.csv).

**Data used:** the static build (every page), the sitemap, Search Console Performance exports for 26 Nov–2 Dec and 1–7 Dec 2026 (pages and top 1,000 queries), and the Search Console coverage drilldowns of 9 Dec. **Not yet available:** a 90-day Pages export, so "zero impressions" below means zero in those 14 days. Google Analytics was not connected.

## 1. URLs audited

| Type | Built pages | Indexable | Clicks (14 d) | Impressions (14 d) |
|---|---|---|---|---|
| Route pages (distance and fuel cost between cities) | 247 | 247 | 80 | 68,630 |
| Country calculators (e.g. /sa/fuel-cost) | 24 | 24 | 15 | 3,300 |
| General calculators (/calculators/…) | 35 | 35 | 4 | 1,471 |
| Articles (/guides/…) | 16 | 16 | 0 | 107 |
| Country hubs (/sa, /eg …) | 22 | 3 | 0 | 86 |
| Category hubs | 18 | 8 | 0 | 21 |
| Home and static pages | 12 | 12 | 0 | 16 |
| **Total** | **374** | **345** | **~99** | **~73,600** |

Sitemap: 343 URLs, all of them real indexable pages; no noindexed page is in it. Old URLs (car-fuel-cost, /pages/…, retired shop URLs, old country calculator URLs) redirect (301) or return 410.

## 2. Pages with zero impressions (14 days)

39 of 345 indexable pages. Most have a clear reason:

- 7 static/legal pages (About, Privacy, Terms, Changelog, Sources, Guides index, Search Console verification file): normal.
- 5 category hubs and 4 articles: navigation pages, or published/discovered recently.
- 2 articles published 9 Dec.
- **4 high-demand country calculators: /sa/vat-calculator, /ae/vat-calculator, /sa/end-of-service-reward, /ae/end-of-service-reward.** These target searches with thousands of monthly queries, so zero impressions points to an indexing or quality problem, not a lack of demand.
- 6 routes in Comoros and Djibouti, 5 other Saudi routes, and 3 calculators (BMI, fuel-prices, Ramadan countdown).

## 3. Proposed actions

| Action | Pages | What |
|---|---|---|
| KEEP | 287 | Receive impressions or have a clear purpose |
| KEEP (noindex) | 29 | 19 thin country hubs and 10 category hubs, noindexed on purpose; they stay crawlable for their links |
| KEEP (new / wait / watch) | 20 | Too new, not crawled yet, or no impressions yet; recheck with 90-day data |
| IMPROVE | 32 | See below |
| MERGE | 0 | No overlapping pages found: no duplicate titles or H1s, and no 8-word phrase repeated between articles |
| REVIEW (possible REMOVE) | 6 | /km/trip-cost/* (5) and /dj/trip-cost/djibouti-arta |
| REMOVE now | 0 | Nothing removed without the 90-day data |

**IMPROVE (32):**
- 4 high-demand country calculators: Saudi/UAE VAT and end-of-service.
- 2 fuel pages ranking ~21–23 (/sa/fuel-cost, /eg/fuel-cost).
- 15 general calculators that Google crawled but did not index: calorie, car depreciation, car finance, date difference, discount, GPA, Hijri age, Hijri converter, lease vs buy, net salary, ovulation, pregnancy, tire size, traffic fines, vehicle fees.
- 11 routes also crawled but not indexed: Doha ×4, Baghdad ×2, Beirut–Byblos, Tripoli–Zawiya, Dubai–Hatta, Dammam–Bisha, Madinah airport–Makkah.

"Crawled – currently not indexed" means Google saw the page and judged it not worth indexing yet. These need page-specific content (worked examples, country rules, FAQs that aren't on any other page), not more of the same template.

**REVIEW (6):** Comoros and Djibouti route pages had no impressions while routes in other countries get thousands. Proposed: if the 90-day export also shows ~0, remove them with 410 Gone (or 301 to the country hub) and drop them from the sitemap. Waiting for your OK and the data.

## 4. Articles published (Dec 2026)

| Article | Target searches |
|---|---|
| /guides/arab-fuel-prices-december-2026 | أسعار البنزين في الدول العربية ديسمبر 2026 |
| /guides/egypt-electricity-bill-calculation-guide | طريقة حساب فاتورة الكهرباء، حساب فاتورة الكهرباء بالكيلو وات |
| /guides/gulf-fuel-prices-in-saudi-riyal | سعر البنزين في البحرين/عمان بالريال السعودي، سعر الديزل في عمان بالريال السعودي |

Each article is checked before publishing: 800+ words, no 8-word phrase shared with any other page, every figure checked against an official source, and every link resolving.

## 5. Existing pages optimized (Dec 2026)

- **Gulf route pages (137):** title and H1 now use the question as searched ("كم تبعد {to} عن {from}؟ … بنزين N ريال"), and the description uses the other phrasing.
- **Fuel price data:** all 22 countries updated to December prices.
- **Fuel pages for pegged currencies:** descriptions lead with the Saudi riyal price.
- **Topic clusters:** the Saudi end-of-service, VAT and AC-electricity guides now link to /sa/end-of-service-reward, /sa/vat-calculator, /ae/vat-calculator and /sa/electricity-bill (they only linked to the generic calculators).
- **About page:** said 26 calculators; it now shows live counts (35 calculators, 247 route pages, 16 guides).
- **Terms page:** expanded from 118 to 397 words, adding data accuracy, acceptable use, external links and ads, and changes to the terms.

## 6. Technical issues found and fixed

| Issue | Fix |
|---|---|
| 35 broken internal links (/{country}/trip-cost, /{country}/fuel-cost in 15 countries) | Point to existing pages; 0 broken links now |
| 26 internal links to redirects (old car-fuel-cost) | Retired calculator removed from all lists; 0 now |
| Old /{country}/{calculator} URLs returned 404 on Cloudflare (Search Console "other 4xx") | Worker 301s them to /calculators/{slug}, as Vercel did |
| Contact form showed "message received" but sent nothing | Opens the visitor's email app with the message filled in; the confirmation says so |
| WebSite schema declared a site search at /calculators/?q= that doesn't exist | Removed (Google retired the sitelinks search box) |
| Site paused on Vercel (402 for a month) | Moved to Cloudflare static hosting; no usage limits |
| Bing not notified of changes | IndexNow set up; 341 sitemap URLs + 50 redirected URLs submitted |

**Checked and fine:** no duplicate titles, descriptions or H1s; canonicals on every indexable page; robots.txt allows search engines and blocks AI-training and SEO-scraper bots; no fake ratings or offers in structured data; mobile layout has no horizontal overflow (checked at 375 px); viewport allows zoom.

**Not measured:** Core Web Vitals and PageSpeed (the PageSpeed API quota was used up and the local Lighthouse run was not permitted). Check them in Search Console under Experience → Core Web Vitals once there is enough field data from the Cloudflare site.

## 7. Remaining AdSense readiness issues

1. **"Crawled – currently not indexed" (30 pages).** The biggest quality signal to fix before applying: Google is saying these pages add little. Improve the 15 calculators and 11 routes listed above first.
2. **Consent banner for EEA, UK and Swiss visitors.** AdSense requires a Google-certified consent message for visitors from these regions. Most traffic is from Arab countries, but some impressions come from Europe. Turn on the free consent message in AdSense → Privacy & messaging when ads are enabled.
3. **ads.txt** is a placeholder. Add the publisher line (`google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`) once AdSense gives you the ID.
4. **Contact email:** confirm info@lsayartk.com receives mail; the contact form now depends on it.
5. **Templated route pages (247).** Each has computed, route-specific text, but they share one template. Keep only routes with real search demand (see the REVIEW list) so the site doesn't look like scaled content.
6. **About page:** names no person or company. Optional, but a named editor or owner and a country of operation build trust with reviewers and users.

## 8. Current daily clicks

1–7 Dec 2026: 6, 9, 5, 8, 10, 11, 13 clicks a day (62 in total, average 8.9 a day) from about 5,700 impressions a day. CTR rose from 0.12% to 0.21% over the week; the new route titles went live on 5 Dec.

## 9. Plan to reach 50–60 clicks a day

Target: 55 clicks a day ≈ 6,500 impressions × 0.85% CTR, or 9,000 × 0.6%.

| Lever | Now | Target | Expected clicks a day |
|---|---|---|---|
| Route pages: query-matched titles (done), move from position ~8 to top 3 on "كم تبعد" queries | 0.15% CTR on ~5,300 impressions a day | 0.4–0.5% | 20–25 |
| Fuel price pages: monthly updates on the 1st and after the Saudi review on the 11th | ~0.5% CTR, ~200 impressions a day | 1.5% on ~400 a day | 5–6 |
| Get the 30 not-indexed pages indexed (calculators and routes) | 0 | ~1,000 impressions a day at 0.5% | 5 |
| Saudi/UAE VAT and end-of-service pages ranking (high demand) | 0 | page 1–2 for long-tail variants | 5–10 |
| 1–2 demand-backed articles a week (fuel, electricity, VAT, routes) | 3 published | ~15 by end of Feb | 5–10 |
| New route pages only where demand is measured | 247 | +20–30 with measured demand | 5 |

**Milestones:** about 20 clicks a day by the end of December, 35 by the end of January, and 50–60 by February–March 2027, if rankings respond as they did in November. Track weekly in Search Console: clicks, impressions, CTR and position for the route pages (`/trip-cost/`), the fuel pages (`fuel-cost`), the calculators and the guides.

## 10. Next steps, in order

1. Export Performance → Pages and Queries for the last 3 months, so the zero-impression list and the REVIEW decisions use 90-day data.
2. Use URL Inspection → "Request indexing" on /sa/vat-calculator, /sa/end-of-service-reward, /ae/vat-calculator and /ae/end-of-service-reward. Report what it says ("URL is not on Google" vs "indexed").
3. Improve the 15 not-indexed calculators: add page-specific examples and FAQs.
4. After 11 Dec: update Saudi fuel prices (Aramco review) on the Saudi fuel page and in the Gulf riyal article.
5. On 1 Jan 2027: update the monthly fuel prices and publish the January fuel article.
6. Decide the 6 REVIEW routes once the 90-day data is in.
7. Apply for AdSense once "crawled – currently not indexed" falls below about 10 pages.
