import { describe, it, expect } from 'vitest';
import { selectFine, calculateTrafficFines } from './calculate';
import { ALL_COUNTRIES_DATA } from '../../data/countries';

describe('traffic fines are picked by violation type, not list position', () => {
  it('every country returns a fine of the requested type (or none), never another violation', () => {
    for (const [cc, d] of Object.entries(ALL_COUNTRIES_DATA)) {
      const fines = d.vehicle.value?.trafficFines || [];
      const red = selectFine(fines, 2);
      if (red) expect(red.violationAr, cc).toMatch(/حمراء|الحمراء|الضوئية|إشارة الضوء|الأضواء/);
      const belt = selectFine(fines, 3);
      if (belt) expect(belt.violationAr, cc).toMatch(/حزام/);
      const phone = selectFine(fines, 4);
      if (phone) expect(phone.violationAr, cc).toMatch(/هاتف|الهاتف|النقال/);
      for (const o of [0, 1]) {
        const sp = selectFine(fines, o);
        if (sp) expect(sp.violationAr, `${cc} speed ${o}`).toMatch(/سرعة|السرعة/);
      }
    }
  });

  it('Kuwait "speeding" no longer returns the red-light fine (regression)', () => {
    const r = calculateTrafficFines({ violationIndex: 0 }, ALL_COUNTRIES_DATA.kw);
    const desc = r.details?.find((x) => x.label === 'وصف المخالفة')?.value as string;
    expect(desc).toMatch(/السرعة/);
    expect(desc).not.toMatch(/الحمراء/);
  });

  it('says so when a country lists no fine of that type', () => {
    const r = calculateTrafficFines({ violationIndex: 4 }, ALL_COUNTRIES_DATA.ly);
    expect(r.primary.formattedValue).toBe('غير مدرجة لهذه الدولة');
  });
});
