// ملف يحتوي على جميع منتجات زايورا
// يمكن استخدامه بدلاً من قاعدة البيانات لعرض الموقع بشكل تجريبي

export interface Product {
  id: number;
  category: string;
  categoryEn?: string;
  title: string;
  description: string;
  longDescription?: string;
  price: number;
  oldPrice?: number | null;
  image: string;
  alt: string;
  images?: string[]; // للصور المتعددة في صفحة التفاصيل
  isBestSeller?: boolean;
  rating?: number;
  reviewCount?: number;
  benefits?: string[];
  inStock?: boolean;
  tags?: string[];
}

export const products: Product[] = [
  {
    id: 1,
    category: "عناية بالوجه",
    categoryEn: "face-care",
    title: "ماسك طين البحر الميت",
    description: "قناع غني بمعادن البحر الميت وزيت الزيتون البكر لتنقية وترطيب البشرة.",
    longDescription: "ماسك طين البحر الميت من زايورا بتركيبته الفريدة يعمل على سحب الشوائب والزيوت الزائدة من المسام مع الحفاظ على ترطيب البشرة بفضل زيت الزيتون الطبيعي. مثالي لتجديد خلايا الوجه ومنحه نضارة فورية.",
    price: 75,
    oldPrice: null,
    image: "/products/dead-sea-mud-mask.jpeg",
    alt: "Zayora Dead Sea Mud Mask Jar",
    rating: 4.9,
    reviewCount: 156,
    benefits: ["تنقية المسام", "ترطيب طبيعي", "غني بالمعادن"],
    inStock: true,
    tags: ["بحر ميت", "ماسك", "عناية بالوجه"]
  },
  {
    id: 2,
    category: "عناية بالوجه",
    categoryEn: "face-care",
    title: "كريم الوجه المرطب",
    description: "ترطيب عميق بخلاصة زيت الزيتون والأعشاب الطبيعية.",
    longDescription: "كريم الهيدريتينج من زايورا مصمم خصيصاً للبشرة التي تحتاج إلى تغذية مكثفة. يمتص بسرعة فائقة ليعمل على إصلاح الحاجز الواقي للبشرة ومنحها ملمساً حريرياً طوال اليوم.",
    price: 85,
    oldPrice: null,
    image: "/products/hydrating-face-cream.jpeg",
    alt: "Zayora Hydrating Face Cream",
    rating: 5.0,
    reviewCount: 89,
    benefits: ["ترطيب يدوم 24 ساعة", "سريع الامتصاص", "مكونات طبيعية 100%"],
    inStock: true,
    tags: ["كريم", "ترطيب", "نضارة"]
  },
  {
    id: 3,
    category: "عناية بالشعر",
    categoryEn: "hair-care",
    title: "سيروم النضارة (Glow Serum)",
    description: "مزيج فاخر من زيت الأرغان والزيوت العشبية لنعومة ولمعان الشعر.",
    longDescription: "سيروم زايورا للشعر يعمل على علاج التقصيف ومنح الشعر لمعاناً صحياً دون ملمس دهني. يحتوي على خلاصة الأرغان النقي لتغذية البصيلات وحماية الشعر من العوامل الخارجية.",
    price: 90,
    oldPrice: null,
    image: "/products/glow-serum.jpeg",
    alt: "Zayora Glow Serum for Hair",
    rating: 4.8,
    reviewCount: 112,
    isBestSeller: true,
    benefits: ["علاج التقصيف", "لمعان فوري", "رائحة عطرية مميزة"],
    inStock: true,
    tags: ["سيروم", "شعر", "أرغان"]
  },
  {
    id: 4,
    category: "تنظيف البشرة",
    categoryEn: "cleansing",
    title: "تونر الورد المنعش",
    description: "تونر طبيعي بماء الورد وزيت الزيتون لموازنة درجة حموضة البشرة.",
    longDescription: "يعمل التونر المنعش من زايورا على غلق المسام بعد التنظيف وتهدئة البشرة الحساسة. تركيبته اللطيفة تجعل استخدامه مثالياً كخطوة أساسية في روتينك اليومي قبل المكياج أو بعد الغسول.",
    price: 55,
    oldPrice: null,
    image: "/products/revitalizing-toner.jpeg",
    alt: "Zayora Revitalizing Toner Bottle",
    rating: 4.7,
    reviewCount: 45,
    benefits: ["موازنة الـ pH", "تهدئة البشرة", "تصغير المسام"],
    inStock: true,
    tags: ["تونر", "ماء ورد", "عناية"]
  },
  {
    id: 5,
    category: "تنظيف البشرة",
    categoryEn: "cleansing",
    title: "الغسول المنقي للوجه",
    description: "غسول لطيف بمعادن البحر الميت لتنظيف البشرة بعمق.",
    longDescription: "غسول زايورا المنقي يزيل الأوساخ والمكياج بلطف مع الحفاظ على توازن الرطوبة الطبيعي. يترك وجهك نظيفاً ومنتعشاً وجاهزاً للخطوات التالية في روتين العناية.",
    price: 60,
    oldPrice: null,
    image: "/products/purifying-facial-cleanser.jpeg",
    alt: "Zayora Purifying Facial Cleanser",
    rating: 4.9,
    reviewCount: 78,
    benefits: ["تنظيف عميق", "خالي من السلفات", "مناسب لجميع أنواع البشرة"],
    inStock: true,
    tags: ["غسول", "تنظيف", "وجه"]
  },
  {
    id: 6,
    category: "المقشرات",
    categoryEn: "scrubs",
    title: "مقشر البشرة المجدد",
    description: "بأملاح البحر الميت وزيت الورد لإزالة الخلايا الميتة.",
    longDescription: "مقشر زايورا (Reviving Scrub) يجمع بين قوة التقشير الفيزيائي والترطيب الزيتي. يعمل على تجديد سطح البشرة وإعطائها ملمساً ناعماً جداً وتوحيد لونها.",
    price: 65,
    oldPrice: null,
    image: "/products/reviving-scrub.jpeg",
    alt: "Zayora Reviving Scrub Tube",
    rating: 4.8,
    reviewCount: 63,
    benefits: ["توحيد لون البشرة", "إزالة الجلد الميت", "نعومة فائقة"],
    inStock: true,
    tags: ["مقشر", "سكراب", "تجديد"]
  },
  {
    id: 7,
    category: "صابون يدوي",
    categoryEn: "soap",
    title: "صابونة زيت الزيتون (هدية)",
    description: "صابونة طبيعية فاخرة مغلفة يدوياً كهدية مميزة.",
    longDescription: "صابونة زايورا التقليدية مطورة بلمسة عصرية، مصنوعة من زيت زيتون نقي 100%. تأتي بتغليف فاخر يجعلها الخيار الأجمل للهدايا الطبيعية.",
    price: 25,
    oldPrice: null,
    image: "/products/soap-gift.jpeg",
    alt: "Zayora Soap Gift Box",
    rating: 4.5,
    reviewCount: 31,
    benefits: ["طبيعية بالكامل", "تغليف هدايا فاخر", "ترطيب لليدين والجسم"],
    inStock: true,
    tags: ["صابون", "يدوي", "هدية"]
  },
  {
    id: 8,
    category: "عروض خاصة",
    categoryEn: "bundles",
    title: "مجموعة ZAYORA الكاملة",
    description: "المجموعة الكاملة لروتين عناية شامل بأفضل سعر.",
    longDescription: "تضم هذه المجموعة جميع منتجات زايورا السبعة لتوفر لك روتين عناية متكامل من التنظيف إلى الترطيب المكثف. العرض الأوفر والأكثر طلباً.",
    price: 380,
    oldPrice: 455,
    image: "/products/collection1.jpeg",
    alt: "Zayora Full Collection Bundle",
    isBestSeller: true,
    rating: 5.0,
    reviewCount: 210,
    benefits: ["توفير 16%", "شحن مجاني", "روتين متكامل"],
    inStock: true,
    tags: ["باكيج", "توفير", "المجموعة الكاملة"]
  },
  {
    id: 9,
    category: "عروض خاصة",
    categoryEn: "bundles",
    title: "مجموعة عيد الام",
    description: "مجموعة زايورا للامهات تقدمها في عيد الام للعناية الكاملة واشراق اكتر لانها تستحق...",
    longDescription: "باكيج التوفير الصغير يركز على الخطوات الثلاث الأهم في روتين العناية بالبشرة: التنظيف، التوازن، والترطيب. مناسب جداً للاستخدام اليومي المستمر.",
    price: 180,
    oldPrice: 200,
    image: "/products/mother-cooection.jpeg",
    alt: "Zayora Mother Collection",
    rating: 4.9,
    reviewCount: 95,
    benefits: ["توفير إضافي", "روتين يومي سريع", "مناسب لجميع أنواع البشرة"],
    inStock: true,
    tags: ["باكيج", "توفير", "أساسيات"]
  }
];

// دوال مساعدة للتعامل مع المنتجات
export const getProductById = (id: number): Product | undefined => {
  return products.find(product => product.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter(product => product.category === category);
};

export const getBestSellers = (): Product[] => {
  return products.filter(product => product.isBestSeller);
};

export const getRelatedProducts = (productId: number, limit: number = 4): Product[] => {
  const product = getProductById(productId);
  if (!product) return [];
  
  return products
    .filter(p => p.id !== productId && p.category === product.category)
    .slice(0, limit);
};

export const getAllCategories = (): string[] => {
  return [...new Set(products.map(product => product.category))];
};

export const getAllTags = (): string[] => {
  const allTags = products.flatMap(product => product.tags || []);
  return [...new Set(allTags)];
};

// التصدير الافتراضي للمنتجات
export default products;