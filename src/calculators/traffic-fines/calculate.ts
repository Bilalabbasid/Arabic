import { CountryData } from '../../data/countries/types';
import { CalculationResult } from '../../types/calculator';

export interface TrafficFinesInputs {
  violationIndex?: number;
  discountPercent?: number;
  pointsAccumulated?: number;
}

type Fine = { categoryAr: string; violationAr: string; minFine: number; maxFine?: number; blackPoints?: number };

const IS_SPEED = /سرعة|السرعة/;
const IS_RED_LIGHT = /حمراء|الحمراء|الضوئية|إشارة الضوء|الأضواء/;
const IS_SEAT_BELT = /حزام/;
const IS_PHONE = /هاتف|الهاتف|النقال/;

/**
 * Form options: 0 = speeding (the country's lower band), 1 = speeding (higher band), 2 = red light,
 * 3 = seat belt, 4 = handheld phone. Countries with a single speeding fine return it for both bands.
 * A fine that covers two types (e.g. "seat belt and phone") matches both. Returns undefined when the
 * country has no fine of that type.
 */
export function selectFine<T extends Fine>(fines: T[], option: number): T | undefined {
  if (option === 0 || option === 1) {
    const speeding = fines.filter((f) => IS_SPEED.test(f.violationAr)).sort((a, b) => a.minFine - b.minFine);
    return option === 0 ? speeding[0] : speeding[speeding.length - 1];
  }
  const test = option === 2 ? IS_RED_LIGHT : option === 3 ? IS_SEAT_BELT : option === 4 ? IS_PHONE : null;
  return test ? fines.find((f) => test.test(f.violationAr)) : undefined;
}

export function calculateTrafficFines(inputs: TrafficFinesInputs, country?: CountryData): CalculationResult {
  const currencySymbol = country?.basics.currency.symbolAr || 'ر.س';
  const minorUnits = country?.basics.currency.minorUnits ?? 2;

  const fines = country?.vehicle.value?.trafficFines || [
    { categoryAr: 'السرعة الزائدة', violationAr: 'تجاوز السرعة المقررة من 10 إلى 20 كم/س', minFine: 150, maxFine: 300 },
    { categoryAr: 'السرعة الزائدة', violationAr: 'تجاوز السرعة المقررة من 20 إلى 30 كم/س', minFine: 300, maxFine: 500 },
    { categoryAr: 'الإشارات المرورية', violationAr: 'تجاوز إشارة الضوء الأحمر', minFine: 3000, maxFine: 6000 },
    { categoryAr: 'السلامة العامة', violationAr: 'عدم ربط حزام الأمان', minFine: 150, maxFine: 300 },
    { categoryAr: 'السلامة العامة', violationAr: 'استخدام الهاتف المحمول أثناء القيادة باليد', minFine: 500, maxFine: 900 },
  ];

  // The form offers five fixed violation types, but each country lists its fines in its own order
  // (and some countries combine or omit types), so pick by type, never by position.
  const selected = selectFine(fines, Number(inputs.violationIndex) || 0);
  if (!selected) {
    const available = fines.map((f) => f.violationAr).join('، ');
    return {
      primary: {
        label: 'قيمة المخالفة المرورية المقررة',
        value: 0,
        formattedValue: 'غير مدرجة لهذه الدولة',
        unit: currencySymbol,
      },
      details: [
        { label: 'ملاحظة', value: `لا تتضمن بياناتنا لهذه الدولة غرامة مستقلة لهذا النوع من المخالفات.` },
        { label: 'المخالفات المتوفرة', value: available },
      ],
      calculationSteps: [`المخالفات المدرجة لهذه الدولة: ${available}`],
      country: country?.countryCode,
      currency: country?.basics.currency.code,
    };
  }
  const violation = selected;

  const discountRate = Number(inputs.discountPercent) || 0;
  const minFine = violation.minFine;
  const maxFine = violation.maxFine || minFine;
  const discountedMinFine = minFine * (1 - discountRate / 100);
  const discountedMaxFine = maxFine * (1 - discountRate / 100);

  const fmt = (num: number) =>
    new Intl.NumberFormat('en-US', {
      minimumFractionDigits: minorUnits,
      maximumFractionDigits: minorUnits,
    }).format(num);

  const rows = fines.map((f, i) => ({
    period: f.violationAr,
    values: {
      category: f.categoryAr,
      fine: f.maxFine && f.maxFine !== f.minFine ? `${fmt(f.minFine)} - ${fmt(f.maxFine)} ${currencySymbol}` : `${fmt(f.minFine)} ${currencySymbol}`,
      points: f.blackPoints ? `${f.blackPoints} نقاط` : '-',
    },
  }));

  return {
    primary: {
      label: 'قيمة المخالفة المرورية المقررة',
      value: discountedMinFine,
      formattedValue: minFine !== maxFine
        ? `من ${fmt(discountedMinFine)} إلى ${fmt(discountedMaxFine)} ${currencySymbol}`
        : `${fmt(discountedMinFine)} ${currencySymbol}`,
      unit: currencySymbol,
      badge: discountRate > 0 ? `خصم ${discountRate}%` : violation.categoryAr,
    },
    secondary: [
      {
        label: 'الحد الأدنى للغرامة',
        value: discountedMinFine,
        formattedValue: `${fmt(discountedMinFine)} ${currencySymbol}`,
        unit: currencySymbol,
        isCurrency: true,
      },
      {
        label: 'الحد الأعلى للغرامة',
        value: discountedMaxFine,
        formattedValue: `${fmt(discountedMaxFine)} ${currencySymbol}`,
        unit: currencySymbol,
        isCurrency: true,
      },
    ],
    details: [
      ...(country?.vehicle.value?.finesVerified
        ? []
        : [{ label: 'تنبيه', value: 'لم نتحقق بعد من قيم هذه الغرامات في مصدر رسمي حديث لهذه الدولة؛ اعتبرها تقديرية وراجع جهة المرور.' }]),
      ...(country?.vehicle.value?.finesNoteAr ? [{ label: 'ملاحظة', value: country.vehicle.value.finesNoteAr }] : []),
      { label: 'وصف المخالفة', value: violation.violationAr },
      { label: 'التصنيف المروري', value: violation.categoryAr },
      { label: 'النقاط المرورية المسجلة', value: violation.blackPoints ? `${violation.blackPoints} نقاط سوداء` : 'لا توجد نقاط' },
      { label: 'المرجع واللائحة الرسمية', value: country?.vehicle.law || 'نظام المرور ولائحته التنفيذية' },
    ],
    breakdown: {
      columns: [
        { key: 'category', label: 'التصنيف' },
        { key: 'fine', label: 'الغرامة المقررة' },
        { key: 'points', label: 'النقاط' },
      ],
      rows,
    },
    calculationSteps: [
      `المخالفة: ${violation.violationAr}`,
      `الغرامة النظامية: من ${fmt(minFine)} إلى ${fmt(maxFine)} ${currencySymbol}`,
      discountRate > 0 ? `بعد تطبيق خصم السداد (${discountRate}%): من ${fmt(discountedMinFine)} إلى ${fmt(discountedMaxFine)} ${currencySymbol}` : 'السداد بالقيمة النظامية الكاملة',
    ],
    country: country?.countryCode,
    currency: country?.basics.currency.code,
  };
}
