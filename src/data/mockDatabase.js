export const CORE_ALLERGENS = [
  { id: 'Nuts', en: 'Peanuts & Tree Nuts', ar: 'الفول السوداني والمكسرات' },
  { id: 'Dairy', en: 'Dairy', ar: 'الألبان' },
  { id: 'Gluten', en: 'Gluten', ar: 'الجلوتين' },
  { id: 'Fish', en: 'Fish', ar: 'الأسماك' },
  { id: 'Seafood', en: 'Seafood', ar: 'المأكولات البحرية' },
  { id: 'Eggs', en: 'Eggs', ar: 'البيض' },
];

export const OTHER_ALLERGEN_SUGGESTIONS = ['Sesame', 'Soy', 'Mustard'];

export const PRESET_PERSONAS = {
  omar: {
    id: 'omar',
    name: 'Omar Al-Ghamdi',
    nameAr: 'عمر الغامدي',
    email: 'omar.alghamdi@uqu.edu.sa',
    isGuest: false,
    allergens: ['Nuts'],
    severity: 'Severe',
  },
  sarah: {
    id: 'sarah',
    name: 'Sarah',
    nameAr: 'سارة',
    email: 'sarah.parent@example.com',
    isGuest: false,
    allergens: ['Dairy', 'Gluten'],
    severity: 'Moderate',
  },
};

export const BARCODE_PRODUCTS = [
  {
    barcode: '6281007998877',
    name: 'Pure Oat Biscuits',
    nameAr: 'بسكويت الشوفان النقي',
    brand: 'Green Harvest',
    allergens: ['Gluten'],
    mayContain: [],
    plainSummary: 'Wholegrain rolled oats, sunflower oil, cane sugar.',
    plainSummaryAr: 'شوفان كامل الحبة، زيت دوار الشمس، سكر القصب.',
  },
  {
    barcode: '6281007123456',
    name: 'Hazelnut Cocoa Spread',
    nameAr: 'شوكولاتة البندق القابلة للدهن',
    brand: 'ChocoVelvet',
    allergens: ['Nuts', 'Dairy'],
    mayContain: ['Soy'],
    plainSummary: 'Roasted hazelnuts (13%), skim milk powder, cocoa, soy lecithin.',
    plainSummaryAr: 'بندق محمص (13%)، حليب مجفف منزوع الدسم، كاكاو، ليسيثين الصويا.',
  },
  {
    barcode: '6281007445566',
    name: 'Cheddar Herb Crackers',
    nameAr: 'مقرمشات جبنة الشيدر والأعشاب',
    brand: 'Golden Bake',
    allergens: ['Dairy', 'Gluten'],
    mayContain: ['Eggs'],
    plainSummary: 'Enriched wheat flour, aged cheddar cheese, butter, rosemary.',
    plainSummaryAr: 'دقيق قمح، جبن شيدر معتّق، زبدة، إكليل الجبل.',
  },
  {
    barcode: '6281007332211',
    name: 'Wild Salmon Fillet Pack',
    nameAr: 'فيليه سلمون بري مبرد',
    brand: 'Red Sea Fresh',
    allergens: ['Fish'],
    mayContain: ['Seafood'],
    plainSummary: '100% Atlantic wild salmon fillet with sea salt.',
    plainSummaryAr: 'فيليه سلمون أطلسي صافي مع ملح البحر.',
  },
  {
    barcode: '6281007661122',
    name: 'Plain Rice Cakes',
    nameAr: 'كعك الأرز السادة',
    brand: 'LightGrain',
    allergens: [],
    mayContain: [],
    plainSummary: 'Puffed brown rice and a pinch of sea salt. Top-8 allergen free.',
    plainSummaryAr: 'أرز بني منتفخ ورشة ملح بحر. خالٍ من مسببات الحساسية الثمانية.',
  },
];

export const SAFE_ALTERNATIVES_CATALOG = [
  {
    id: 'alt-1',
    name: 'SunButter Seed Spread',
    nameAr: 'زبدة بذور دوار الشمس',
    brand: 'NutFree Kitchen',
    allergens: [],
    note: 'Nut-free, dairy-free, creamy chocolate option',
    noteAr: 'خالية من المكسرات والألبان، بديل آمن لدهن البندق',
  },
  {
    id: 'alt-2',
    name: 'Organic Rice Cakes (Unsalted)',
    nameAr: 'كعك الأرز العضوي',
    brand: 'LightGrain',
    allergens: [],
    note: 'Gluten-free, dairy-free, nut-free snack',
    noteAr: 'وجبة خفيفة خالية من الجلوتين والألبان والمكسرات',
  },
  {
    id: 'alt-3',
    name: 'Coconut Yogurt Cup',
    nameAr: 'زبادي جوز الهند الطبيعي',
    brand: 'PurePlant',
    allergens: [],
    note: 'Dairy-free, soy-free, nut-free fermented coconut',
    noteAr: 'خالٍ من الألبان والصويا والمكسرات',
  },
  {
    id: 'alt-4',
    name: 'Quinoa Corn Crisps',
    nameAr: 'رقائق الكينوا والذرة',
    brand: 'Andes Crisp',
    allergens: [],
    note: 'Certified gluten-free & nut-free',
    noteAr: 'معتمد خالٍ من الجلوتين والمكسرات',
  },
];

export const RESTAURANT_MENUS = [
  {
    id: 'menu-1',
    restaurantName: 'Al-Nakheel Grill',
    restaurantNameAr: 'مشويات النخيل',
    dishes: [
      {
        id: 'd1',
        name: 'Grilled Chicken',
        nameAr: 'دجاج مشوي بالصلصة',
        allergens: ['Nuts'],
        mayContain: [],
        reason: 'Hidden nut paste in the sauce',
        reasonAr: 'معجون مكسرات مخفي في الصلصة',
      },
      {
        id: 'd2',
        name: 'Rice Bowl',
        nameAr: 'طبق أرز بخاري',
        allergens: [],
        mayContain: ['Nuts'],
        reason: 'May share a fryer with nuts',
        reasonAr: 'احتمال استخدام مقلاة مشتركة مع المكسرات',
      },
      {
        id: 'd3',
        name: 'Creamy Truffle Pasta',
        nameAr: 'باستا بالكريمة والجبن',
        allergens: ['Gluten', 'Dairy', 'Eggs'],
        mayContain: [],
        reason: 'Contains gluten, dairy or egg',
        reasonAr: 'تحتوي على الجلوتين والألبان والبيض',
      },
      {
        id: 'd4',
        name: 'Herb Grilled Fish',
        nameAr: 'سمك مشوي بالأعشاب',
        allergens: ['Fish'],
        mayContain: [],
        reason: 'Contains fresh white fish fillet',
        reasonAr: 'يحتوي على سمك أبيض طازج',
      },
    ],
  },
  {
    id: 'menu-2',
    restaurantName: 'Mediterranean Table',
    restaurantNameAr: 'المائدة المتوسطية',
    dishes: [
      {
        id: 'm2-d1',
        name: 'Classic Hummus & Tahini',
        nameAr: 'حمص بالطحينة',
        allergens: ['Sesame'],
        mayContain: [],
        reason: 'Contains sesame paste (tahini)',
        reasonAr: 'يحتوي على سمسم (طحينة)',
      },
      {
        id: 'm2-d2',
        name: 'Roasted Veggie Quinoa',
        nameAr: 'كينوا بالخضار المشوية',
        allergens: [],
        mayContain: [],
        reason: 'Prepared cleanly with olive oil & herbs',
        reasonAr: 'محضّر بزيت الزيتون والأعشاب دون مسببات',
      },
      {
        id: 'm2-d3',
        name: 'Baklava Dessert',
        nameAr: 'بقلاوة بالفستق',
        allergens: ['Nuts', 'Gluten', 'Dairy'],
        mayContain: [],
        reason: 'Layered pastry with pistachios & butter',
        reasonAr: 'عجينة رقائق بالفستق والزبدة',
      },
    ],
  },
];

export const ADVISOR_SYMPTOMS = [
  {
    id: 'swelling',
    title: 'Swelling / trouble breathing',
    titleAr: 'تورم الوجه أو الحلق / صعوبة التنفس',
    severity: 'Emergency',
    severityAr: 'حالة طارئة',
    dotColor: '#C62828',
    isEmergency: true,
    steps: [
      'Use your epinephrine auto-injector (EpiPen) into the outer thigh right away.',
      'Call Emergency (997) immediately or have someone nearby place the call.',
      'Lie flat with legs elevated (unless breathing is easier sitting upright) and wait for paramedics.',
    ],
    stepsAr: [
      'استخدم حقنة الإبينفرين (EpiPen) في عضلة الفخذ الخارجية فوراً.',
      'اتصل بالطوارئ (997) حالاً أو اطلب من شخص قريب الاتصال بدلاً منك.',
      'استلقِ وارفَع الساقين (أو اجلس إذا كان التنفس أسهل) وانتظر وصول الإسعاف.',
    ],
  },
  {
    id: 'mistake',
    title: 'Ate Nuts or Gluten by mistake',
    titleAr: 'تناول المكسرات أو الجلوتين بالخطأ',
    severity: 'Emergency',
    severityAr: 'حالة طارئة',
    dotColor: '#C62828',
    isEmergency: true,
    steps: [
      'Keep your emergency medication (epinephrine/inhaler) within arm’s reach right now.',
      'Inform someone next to you about your allergy so they can assist if needed.',
      'Watch for lip swelling, wheezing, or hives—tap Call Emergency (997) immediately if they start.',
    ],
    stepsAr: [
      'اجعل دواء الطوارئ الخاص بك (الإبينفرين أو البخاخ) في متناول يدك فوراً.',
      'أخبر شخصاً بجانبك بنوع حساسيتك ليكون مستعداً للمساعدة.',
      'راقب تورم الشفتين أو صفير الصدر أو الشرى واضغط زر الطوارئ (997) فور ظهورها.',
    ],
  },
  {
    id: 'itching',
    title: 'Mild itching / rash',
    titleAr: 'حكة خفيفة / طفح جلدي',
    severity: 'Moderate',
    severityAr: 'متوسطة',
    dotColor: '#B45F06',
    isEmergency: false,
    steps: [
      'Stop eating the suspected food immediately and rinse your mouth with water.',
      'Take your prescribed oral antihistamine if recommended by your physician.',
      'Monitor skin and breathing closely for 30 minutes. Seek medical help if symptoms spread.',
    ],
    stepsAr: [
      'توقف فوراً عن تناول الطعام المشتبه به واشطف فمك بالماء.',
      'تناول مضاد الهيستامين الموصوف لك من الطبيب عند الحاجة.',
      'راقب الجلد والتنفس لمدة 30 دقيقة، واطلب الرعاية إذا انتشرت الأعراض.',
    ],
  },
  {
    id: 'stomach',
    title: 'Stomach pain / nausea',
    titleAr: 'ألم في المعدة / غثيان',
    severity: 'Moderate',
    severityAr: 'متوسطة',
    dotColor: '#B45F06',
    isEmergency: false,
    steps: [
      'Sit upright calmly and sip small amounts of plain water.',
      'Do not induce vomiting; check the product packaging or menu to identify the trigger.',
      'If dizziness, throat tightness, or persistent vomiting occurs, call 997 immediately.',
    ],
    stepsAr: [
      'اجلس بوضعية مستقيمة وهادئة واشرب رشفات صغيرة من الماء.',
      'لا تجبر نفسك على التقيؤ، وتأكد من مكونات الوجبة لتحديد المسبب.',
      'إذا شعرت بدوار أو ضيق في الحلق أو قيء مستمر، اتصل بـ 997 فوراً.',
    ],
  },
];

export function evaluateProductForProfile(product, profile) {
  const userAllergens = (profile?.allergens || []).map((a) => a.toLowerCase());
  const matched = product.allergens.filter((a) => userAllergens.includes(a.toLowerCase()));
  const matchedTrace = (product.mayContain || []).filter((a) =>
    userAllergens.includes(a.toLowerCase())
  );

  if (matched.length > 0) {
    return {
      status: 'not_safe',
      flaggedAllergens: matched,
    };
  }
  if (matchedTrace.length > 0 && profile?.severity === 'Severe') {
    return {
      status: 'not_safe',
      flaggedAllergens: matchedTrace.map((m) => `${m} (traces)`),
    };
  }
  return {
    status: 'safe',
    flaggedAllergens: [],
  };
}

export function evaluateDishForProfile(dish, profile) {
  const userAllergens = (profile?.allergens || []).map((a) => a.toLowerCase());
  const direct = dish.allergens.filter((a) => userAllergens.includes(a.toLowerCase()));
  const trace = (dish.mayContain || []).filter((a) => userAllergens.includes(a.toLowerCase()));

  if (direct.length > 0) return 'avoid';
  if (trace.length > 0) return 'careful';
  return 'safe';
}
