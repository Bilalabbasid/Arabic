import { CalculatorInput } from '../../types/calculator';

export const trafficFinesSchema: CalculatorInput[] = [
  {
    id: 'violationIndex',
    label: 'نوع المخالفة المرورية',
    type: 'select',
    defaultValue: '0',
    options: [
      { value: '0', label: 'تجاوز السرعة (أخف فئة في نظام دولتك)' },
      { value: '1', label: 'تجاوز السرعة (أشد فئة مدرجة لدولتك)' },
      { value: '2', label: 'تجاوز إشارة الضوء الأحمر' },
      { value: '3', label: 'عدم ربط حزام الأمان' },
      { value: '4', label: 'استخدام الهاتف المحمول باليد أثناء القيادة' },
    ],
  },
  {
    id: 'discountPercent',
    label: 'نسبة تخفيض المخالفات الرسمية (إن وُجدت مبادرة تخفيض)',
    type: 'select',
    defaultValue: '0',
    options: [
      { value: '0', label: 'بدون تخفيض (القيمة الكاملة)' },
      { value: '25', label: 'تخفيض 25% (السداد المبكر)' },
      { value: '50', label: 'تخفيض 50% (المبادرات الوطنية)' },
    ],
  },
];
