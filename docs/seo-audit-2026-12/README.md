# lsayartk.com SEO and AdSense-readiness audit, 9 December 2026

Full URL list with metrics and the proposed action for every page: [url-inventory.csv](url-inventory.csv).

**Data used:** the static build (every page), the sitemap, Search Console Performance for the last 3 months (to 7 Dec 2026: 134 clicks, 98,169 impressions, 338 URLs) and the two 7-day exports, plus the coverage drilldowns of 9 Dec. Google Analytics was not connected.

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

## 2. Pages with zero impressions (90 days)

22 of 345 indexable pages had no impressions in the last 3 months:

- **Published or discovered recently (8):** the two 9-Dec articles, the AC-sizing guide and the dates-time category (discovered, not crawled yet), and four Saudi routes added in late November.
- **Navigation and static pages (7):** Changelog, Guides index, Terms, and the finance, health and tax category hubs.
- **Calculators (3):** BMI, net salary (crawled, not indexed) and weighted percentage.
- **/ae/end-of-service-reward:** zero on a high-demand query, so check its indexing.
- **Comoros routes (5):** /km/trip-cost/moroni-airport, moroni-foumbouni, moroni-mbeni, moroni-mitsamiouli and mutsamudu-domoni. No impressions at all, while routes in every other country get some.

A further 65 indexable pages had under 20 impressions and no clicks. Most are small-town routes, legal pages and general calculators; see the CSV.

The Saudi VAT and end-of-service pages are indexed but rank very deep: /sa/vat-calculator at position 62 (86 impressions) and /sa/end-of-service-reward at position 92 (27 impressions).

## 3. Proposed actions

| Action | Pages | What |
|---|---|---|
| KEEP | 295 | Receive impressions or have a clear purpose |
| KEEP (noindex) | 29 | 19 thin country hubs and 10 category hubs, noindexed on purpose; they stay crawlable for their links |
| KEEP (new / wait / watch) | 13 | Too new, not crawled yet, or no impressions yet |
| IMPROVE | 32 | See below |
| MERGE | 0 | No overlapping pages found: no duplicate titles or H1s, and no 8-word phrase repeated between articles |
| REMOVED | 5 | /km/trip-cost/* : 0 impressions in 90 days; removed 9 Dec 2026 |

**IMPROVE (32):**
- 4 high-demand country calculators: Saudi/UAE VAT and end-of-service.
- 2 fuel pages ranking ~21–23 (/sa/fuel-cost, /eg/fuel-cost).
- 15 general calculators that Google crawled but did not index: calorie, car depreciation, car finance, date difference, discount, GPA, Hijri age, Hijri converter, lease vs buy, net salary, ovulation, pregnancy, tire size, traffic fines, vehicle fees.
- 11 routes also crawled but not indexed: Doha ×4, Baghdad ×2, Beirut–Byblos, Tripoli–Zawiya, Dubai–Hatta, Dammam–Bisha, Madinah airport–Makkah.

"Crawled – currently not indexed" means Google saw the page and judged it not worth indexing yet. These need page-specific content (worked examples, country rules, FAQs that aren't on any other page), not more of the same template.

**REMOVED (5), 9 Dec 2026, approved:** the Comoros route pages had zero impressions in 90 days. They were taken out of the route data, which drops them from the sitemap and internal links, and each URL now 301s to /calculators/trip-cost. The route data is kept in [removed-routes-km.json](removed-routes-km.json). Djibouti–Arta had 3 impressions, so it stays.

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
- **7 calculators Google had crawled but not indexed**, rewritten so the text matches what the calculator actually computes, with figures checked against the calculator (now 784–969 words each):
  - **Car depreciation:** the formula and both examples described a flat rate; the calculator uses declining yearly rates (18/12/10%…). The 3-year example said 63,500; the correct figure is 64,944.
  - **Car finance:** the 120,000 SAR example said 1,745 SAR a month; at the stated 4.5% it is 1,544.16. New FAQs on the final balloon payment (lower instalment, about 2,554 SAR more profit) and instalment-to-salary limits.
  - **Lease vs buy:** the page described cash vs investing, but the calculator compares financed buying (minus resale) with leasing. Rewritten, with three examples (buying wins twice, leasing wins once) and break-even lease payments.
  - **Hijri age:** examples said "about 34 years" for someone born in 1990; recomputed for a stated date (36 Gregorian / 38 Hijri on 9 Dec 2026).
  - **Hijri converter:** two duplicate FAQs replaced with Ramadan/Eid 1448 dates (Umm al-Qura) and why Hijri dates differ between countries.
  - **Tire size:** an example of a change that exceeds the 3% limit, plus FAQs on DOT manufacture dates and fuel consumption.
  - **Net salary:** the new Saudi GOSI rate (10.75%), the 45,000 SAR cap example, and UAE 5% vs 11%.
- **Traffic fines and vehicle fees (9 Dec):**
  - **Bug fixed:** the violation list used Saudi labels for every country, but fines were picked by position, so other countries showed the wrong violation (e.g. "speeding" in Kuwait returned the red-light fine; "20–30 km/h over" in the UAE returned the "over 60 km/h" fine). Fines are now matched by type, with a "not listed" result when a country has none.
  - **Checked against current sources** for 8 countries:
    - **Saudi Arabia and UAE:** correct.
    - **Qatar:** correct under the current law; the new law takes effect 19 Dec 2026 and is noted on the page.
    - **Kuwait fines:** updated to the April 2025 amounts.
    - **Bahrain:** fees and fines updated from the official portal and the 2025 decree-law.
    - **Oman:** registration 20 → 23.
    - **Jordan:** registration 64 → 60, licence 34.80, red light 200–300.
    - **Egypt:** licence 900 since Oct 2026.
  - **Unconfirmed amounts** (Kuwait fees; Oman, Jordan and Egypt fines; Jordan and Egypt fees; all 14 other countries) now show a visible "not verified, estimate" notice instead of passing as official.
  - **Pages:** added FAQs with the Saudi 120/140 km/h speed tables, Kuwait 2025 fines, the Qatar law, Gulf licence validity, and Bahrain/Oman/Jordan fee rules. Removed an invented "≈30 AED delivery fee" and a wrong "inspection is valid 1 year everywhere".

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

2. Use URL Inspection → "Request indexing" on /sa/vat-calculator, /sa/end-of-service-reward, /ae/vat-calculator and /ae/end-of-service-reward. Report what it says ("URL is not on Google" vs "indexed").
3. Done 11 Dec: the 6 remaining calculators (medical sources, complete GPA examples, new FAQs) and the 11 not-indexed routes (a hand-written note on each road). Request indexing on them in URL Inspection, a few a day.
4. After 19 Dec 2026: load Qatar's new fines once the full schedule is published. Verify vehicle fees and fines for the remaining 14 countries.
4. After 11 Dec: update Saudi fuel prices (Aramco review) on the Saudi fuel page and in the Gulf riyal article.
5. On 1 Jan 2027: update the monthly fuel prices and publish the January fuel article.
7. Apply for AdSense once "crawled – currently not indexed" falls below about 10 pages.
