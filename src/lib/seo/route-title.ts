/**
 * Title and H1 wording for route pages, matched to how people in each country search.
 *
 * Search Console (7 days to 2026-12-02): route pages had 31K impressions at position ~7.5 and a
 * 0.09% CTR. In the Gulf, 81% of those searches are phrased "كم تبعد {to} عن {from}"; in Egypt,
 * Syria, Iraq and the Maghreb they are "المسافة بين {from} و{to}". The Nov 2026 test of a
 * cost-first title against the distance title showed no difference (both ~0 clicks), so the title
 * now repeats the searcher's own question and adds the fuel cost, which Google's answer box lacks.
 */
const QUESTION_FORM_COUNTRIES = new Set(['sa', 'ae', 'kw', 'qa', 'bh', 'om']);

/** Routes searched mostly in from-to order ("كم تبعد الخفجي عن الكويت"), per the same export. */
const FROM_FIRST_ROUTES = new Set(['khafji-kuwait', 'khobar-ahsa']);

const MAX = 65;

export interface RouteTitleInput {
  countryCode: string;
  routeId: string;
  from: string;
  to: string;
  km: number;
  duration: string;
  costOneWay?: number;
  currencyWord: string;
}

export function usesQuestionForm(countryCode: string): boolean {
  return QUESTION_FORM_COUNTRIES.has(countryCode.toLowerCase());
}

/** The "كم تبعد X عن Y؟" question in the order people search it. */
export function routeQuestion(routeId: string, from: string, to: string): string {
  return FROM_FIRST_ROUTES.has(routeId) ? `كم تبعد ${from} عن ${to}؟` : `كم تبعد ${to} عن ${from}؟`;
}

function money(n: number): string {
  return n >= 10 ? Math.round(n).toLocaleString('en-US') : n.toFixed(2);
}

/** First candidate that fits in 65 characters (the site name is appended after). */
function fit(...candidates: string[]): string {
  return candidates.find((c) => c.length <= MAX) ?? candidates[candidates.length - 1];
}

export function routeTitle(i: RouteTitleInput): string {
  const fuel = i.costOneWay !== undefined ? `، بنزين ${money(i.costOneWay)} ${i.currencyWord}` : '';
  if (usesQuestionForm(i.countryCode)) {
    const q = routeQuestion(i.routeId, i.from, i.to);
    return fit(
      `${q} ${i.km} كم (${i.duration})${fuel}`,
      `${q} ${i.km} كم${fuel}`,
      `${q} ${i.km} كم (${i.duration})`,
      `${q} ${i.km} كم بالسيارة`,
      `${q} ${i.km} كم`
    );
  }
  return fit(
    `المسافة بين ${i.from} و${i.to} ${i.km} كم (${i.duration}) وتكلفة البنزين`,
    `المسافة بين ${i.from} و${i.to} ${i.km} كم (${i.duration} بالسيارة)`,
    `المسافة بين ${i.from} و${i.to} ${i.km} كم`
  );
}

export function routeH1(countryCode: string, routeId: string, from: string, to: string): string {
  return usesQuestionForm(countryCode)
    ? `${routeQuestion(routeId, from, to)} المسافة بالسيارة وتكلفة البنزين`
    : `المسافة بين ${from} و${to} بالسيارة وتكلفة البنزين`;
}
