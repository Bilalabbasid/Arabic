/**
 * Route pages with the most Search Console impressions that sit just below the top 3
 * (positions 4-12, 18-24 Nov 2026). Linked from the home page, the cars category hub and the
 * trip-cost calculator so stronger pages pass them internal links. Refresh from a new export.
 */
export const POPULAR_ROUTES: Array<{ country: string; id: string }> = [
  { country: 'sa', id: 'madinah-hail' },
  { country: 'sa', id: 'riyadh-taif' },
  { country: 'sa', id: 'tabuk-alula' },
  { country: 'sa', id: 'riyadh-majmaah' },
  { country: 'eg', id: 'cairo-fayoum' },
  { country: 'sa', id: 'tabuk-tayma' },
  { country: 'sa', id: 'khobar-ahsa' },
  { country: 'sa', id: 'riyadh-dawadmi' },
  { country: 'sa', id: 'madinah-tabuk' },
  { country: 'eg', id: 'cairo-aswan' },
  { country: 'sa', id: 'dammam-nairyah' },
  { country: 'sa', id: 'riyadh-doha' },
  { country: 'sa', id: 'hail-qassim' },
  { country: 'sa', id: 'abha-bisha' },
  { country: 'sy', id: 'damascus-latakia' },
  { country: 'sy', id: 'damascus-aleppo' },
];
