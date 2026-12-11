/**
 * Header images for guide articles. Each image is a file at public/images/guides/{slug}.webp
 * (1200 × 675, 16:9). The article page shows it only when that file exists, so a missing image
 * never breaks a page. `altAr` is the image's Arabic alt text; `prompt` is the brief used to
 * generate it (see docs/guide-images/README.md). A test keeps this list in sync with GUIDES.
 */
export const GUIDE_IMAGE_WIDTH = 1200;
export const GUIDE_IMAGE_HEIGHT = 675;

export interface GuideImageBrief {
  altAr: string;
  prompt: string;
}

export const GUIDE_IMAGES: Record<string, GuideImageBrief> = {
  'how-to-calculate-car-fuel-cost': {
    altAr: 'مسدس تعبئة الوقود داخل فتحة خزان سيارة في محطة وقود عند الغروب',
    prompt:
      'Close-up of a fuel nozzle filling a modern white sedan at a clean petrol station in the Gulf at golden hour, a blurred fuel pump in the background, warm light, shallow depth of field.',
  },
  'saudi-end-of-service-gratuity-guide': {
    altAr: 'موظف يسلّم ملف إنهاء الخدمة على مكتب في شركة سعودية حديثة',
    prompt:
      'A modern office desk in Riyadh with a closed document folder, a pen and a cup of Arabic coffee (dallah and finjan), a man in a white thobe seen only from the shoulders down sliding the folder across the desk, soft daylight from large windows.',
  },
  'ac-electricity-consumption-guide': {
    altAr: 'مكيف سبليت معلق على جدار غرفة جلوس مع عداد كهرباء رقمي',
    prompt:
      'A wall-mounted split air conditioner blowing cool air in a bright modern Arab living room with a majlis sofa, a small digital electricity meter display in the foreground slightly out of focus, hot sunny day visible through the window.',
  },
  'ac-sizing-guide': {
    altAr: 'فني يقيس مساحة غرفة بشريط قياس قبل تركيب المكيف',
    prompt:
      'An HVAC technician measuring a room wall with a tape measure next to a new split air conditioner box, empty modern apartment room with large windows and sunlight, the technician seen from behind.',
  },
  'trip-fuel-cost-guide': {
    altAr: 'سيارة عائلية على طريق سريع صحراوي بين مدينتين',
    prompt:
      'A family SUV driving on a long straight desert highway in Saudi Arabia, sand dunes on both sides, clear blue sky, aerial drone view from behind the car, sense of a long road trip.',
  },
  'ecommerce-profit-calculation-guide': {
    altAr: 'طرود شحن جاهزة بجانب حاسوب محمول يعرض لوحة مبيعات متجر إلكتروني',
    prompt:
      'A small home office with stacked cardboard shipping boxes, a laptop showing an abstract sales dashboard with charts (no readable text), a card payment terminal and a smartphone, warm natural light.',
  },
  'loan-installment-calculation-guide': {
    altAr: 'حاسبة ومستندات قرض ومفتاح منزل على طاولة',
    prompt:
      'Flat lay on a wooden table: a calculator, a signed loan agreement with blank lines, a pen, a house key and a few banknotes, soft overhead light, minimal composition.',
  },
  'vat-calculation-guide': {
    altAr: 'فاتورة شراء مطبوعة بجانب جهاز نقاط بيع في متجر',
    prompt:
      'A printed shopping receipt next to a card payment terminal on a store counter, shopping bags blurred in the background, clean bright retail interior.',
  },
  'zakat-wealth-calculation-guide': {
    altAr: 'سبائك ذهب وعملات وحاسبة على قطعة قماش داكنة',
    prompt:
      'Small gold bars, a few gold coins and a simple calculator on dark green velvet cloth, soft warm light, elegant still life, no religious symbols, no people.',
  },
  'bmi-healthy-weight-guide': {
    altAr: 'ميزان رقمي وشريط قياس وتفاح أخضر على أرضية خشبية',
    prompt:
      'A digital bathroom scale with a blank display, a measuring tape and a green apple on a light wooden floor, morning light, healthy lifestyle mood, no people.',
  },
  'car-finance-installment-guide': {
    altAr: 'مفتاح سيارة جديدة فوق عقد تمويل في معرض سيارات',
    prompt:
      'A new car key resting on a car financing contract with blank lines on a showroom desk, a shiny new car blurred in the background of a modern Gulf car dealership.',
  },
  'uae-end-of-service-gratuity-guide': {
    altAr: 'مكتب عمل في دبي مع إطلالة على أبراج المدينة',
    prompt:
      'A tidy office desk with a closed folder and a laptop by a floor-to-ceiling window overlooking the Dubai skyline at dusk, no people, calm professional mood.',
  },
  'hijri-gregorian-date-conversion-guide': {
    altAr: 'هلال في سماء الغروب فوق أفق صحراوي مع تقويم ورقي',
    prompt:
      'A thin crescent moon in a deep blue twilight sky above a desert horizon, a paper wall calendar with blank date squares in the foreground on a windowsill, serene mood.',
  },
  'arab-fuel-prices-december-2026': {
    altAr: 'مضخات وقود حديثة في محطة بنزين ليلاً بإضاءة ساطعة',
    prompt:
      'A row of modern fuel pumps at a brightly lit petrol station at night, cars refuelling softly blurred, wet ground reflecting the lights, wide shot, no brand logos.',
  },
  'egypt-electricity-bill-calculation-guide': {
    altAr: 'عداد كهرباء منزلي مسبق الدفع على جدار في مدخل شقة',
    prompt:
      'A prepaid household electricity meter mounted on the wall of an apartment entrance in Cairo, a hand holding a plastic charging card near it, warm indoor light, realistic and everyday.',
  },
  'gulf-fuel-prices-in-saudi-riyal': {
    altAr: 'سيارة تعبر طريقاً سريعاً نحو منفذ حدودي بين دولتين خليجيتين',
    prompt:
      'A car on a wide highway approaching a modern Gulf land border crossing with a large canopy and lanes, desert landscape, late afternoon light, seen from behind the car, no flags or readable signs.',
  },
};

export const GUIDE_IMAGE_STYLE =
  'Photorealistic editorial photograph, natural light, 16:9 landscape, 1200x675. ' +
  'No text, letters, numbers, logos, flags, watermarks or brand names anywhere in the image. ' +
  'No identifiable faces; people only from behind, from the shoulders down, or as hands. ' +
  'Modern Gulf / Arab setting, modest clothing.';
