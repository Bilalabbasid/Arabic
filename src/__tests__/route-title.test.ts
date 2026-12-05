import { describe, it, expect } from 'vitest';
import { routeTitle, routeH1 } from '@/lib/seo/route-title';
import { ALL_COUNTRIES_DATA } from '@/data/countries';

const base = { from: 'المدينة المنورة', to: 'حائل', km: 450, duration: '4 ساعات و40 دقيقة', currencyWord: 'ريال' };

describe('route titles follow how each country searches', () => {
  it('Gulf: repeats "كم تبعد {to} عن {from}؟" and adds the fuel cost', () => {
    const t = routeTitle({ ...base, countryCode: 'SA', routeId: 'madinah-hail', costOneWay: 78.5 });
    expect(t.startsWith('كم تبعد حائل عن المدينة المنورة؟ 450 كم')).toBe(true);
    expect(t).toContain('بنزين 79 ريال');
    expect(t.length).toBeLessThanOrEqual(65);
  });

  it('Gulf: routes searched in from-to order keep that order', () => {
    const t = routeTitle({ ...base, countryCode: 'sa', routeId: 'khafji-kuwait', from: 'الخفجي', to: 'الكويت', km: 130, costOneWay: 22.7 });
    expect(t.startsWith('كم تبعد الخفجي عن الكويت؟')).toBe(true);
  });

  it('elsewhere: "المسافة بين {from} و{to}" as searched in Egypt, Syria, Iraq and the Maghreb', () => {
    const t = routeTitle({ ...base, countryCode: 'eg', routeId: 'luxor-aswan', from: 'الأقصر', to: 'أسوان', km: 215, duration: 'ساعتان و50 دقيقة', costOneWay: 80, currencyWord: 'جنيه' });
    expect(t.startsWith('المسافة بين الأقصر وأسوان 215 كم')).toBe(true);
    expect(routeH1('eg', 'luxor-aswan', 'الأقصر', 'أسوان')).toBe('المسافة بين الأقصر وأسوان بالسيارة وتكلفة البنزين');
  });

  it('every real route title fits in 65 characters, or is the bare question when the names are long', () => {
    for (const [cc, d] of Object.entries(ALL_COUNTRIES_DATA)) {
      for (const r of d.routes) {
        const t = routeTitle({ countryCode: cc, routeId: r.id, from: r.fromCityAr, to: r.toCityAr, km: r.distanceKm, duration: '10 ساعات و45 دقيقة', costOneWay: 1234.5, currencyWord: d.basics.currency.nameAr.split(' ')[0] });
        if (t.length > 65) expect(t, `${cc}/${r.id}`).toMatch(/؟ [\d.]+ كم$|^المسافة بين .+ [\d.]+ كم$/);
      }
    }
  });
});
