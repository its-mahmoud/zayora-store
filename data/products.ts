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
    category: "زيوت طبيعية",
    categoryEn: "oils",
    title: "زيت الجسم الفاخر",
    description: "خلاصة الزيوت العضوية لترطيب عميق وبشرة حريرية تدوم طوال اليوم.",
    longDescription: "زيت الجسم الفاخر من زايورا هو مزيج فريد من أجود الزيوت الطبيعية المستخلصة بعناية. يحتوي على زيت اللوز الحلو، زيت جوز الهند العضوي، وزيت الجوجوبا ليمنح بشرتك ترطيباً عميقاً يدوم طويلاً. يمتص بسرعة ولا يترك أي دهون، مما يجعله مثالياً للاستخدام اليومي.",
    price: 150,
    oldPrice: 190,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuClAOmzmjt9R5q6-xJfpLtEF5gvn6zBTQ8Ve2TjogV5HTWQ6Ru7BaxO5LJm0gMbUJoPLObBO3VdJRCNLNLxDZVIwkOhsOo18C8ij11hOkqfKB6K2id6n6-ZLL-Fhu-RPIPlJRrUzSD0wG4nvVQ808z9pen5NDUP3Dyth7u6aLyrBxW3etiAPiCLC5u2XQzjA6y3dP6sGG-N2G53Bx7kWSRcqFtDiyHPwHP4pTJlrVs_kuhRDRQzwc9W5yZ6HU3XWve5VUB8Yhcv0io",
    alt: "Golden organic body oil bottle",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuClAOmzmjt9R5q6-xJfpLtEF5gvn6zBTQ8Ve2TjogV5HTWQ6Ru7BaxO5LJm0gMbUJoPLObBO3VdJRCNLNLxDZVIwkOhsOo18C8ij11hOkqfKB6K2id6n6-ZLL-Fhu-RPIPlJRrUzSD0wG4nvVQ808z9pen5NDUP3Dyth7u6aLyrBxW3etiAPiCLC5u2XQzjA6y3dP6sGG-N2G53Bx7kWSRcqFtDiyHPwHP4pTJlrVs_kuhRDRQzwc9W5yZ6HU3XWve5VUB8Yhcv0io",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDKAadHxzgmqMCNesn7s-25wdHa6i3MOxGoA91LTi61L7O4_ju5wLpi7KuHkuJDXYuaNQ-ykcxCyqPCcHQkw4g4mj8uk2r1kAkKtqQLVG7q08pP7CeVlk-kLBeLJc9QKx1cWRUa27FVngx_LwhHm_4LxNW8OxYeDMX2nKH0f6A_lImDl3ClkSeTFC7524VLZO5GtvN0YCKmGruC53yM6bfbCzDkOiB-fCFbMpIesZi5ve5k7PJRhEqFuuksuKsTvI-59PDHbILAfYk",
    ],
    rating: 4.8,
    reviewCount: 45,
    benefits: ["ترطيب عميق", "يمتص بسرعة", "غير دهني", "رائحة منعشة"],
    inStock: true,
    tags: ["زيوت", "ترطيب", "عناية يومية"],
  },
  {
    id: 2,
    category: "المقشرات",
    categoryEn: "scrubs",
    title: "مقشر مجدد للجسم",
    description: "بمزيج من أملاح البحر الميت وزيت اللوز لتقشير لطيف وتغذية فائقة.",
    longDescription: "مقشر الجسم المجدد من زايورا يجمع بين فوائد أملاح البحر الميت الغنية بالمعادن وزيت اللوز الحلو المغذي. يعمل على إزالة الخلايا الميتة بلطف، تحسين الدورة الدموية، وترك البشرة ناعمة ومتجددة. مناسب لجميع أنواع البشرة، حتى الحساسة منها.",
    price: 120,
    oldPrice: null,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCuy8KXhx_jxV-3uIvDOlW782WagMgPbW3jkhZz530celhhW4r5yuMcUkPGoqG9zX2_yeHfgZ5iZmZ5NV-oMHQO-ZE-Ls__Fxc4UYnWLC3nR9BPZLTLzRPrc2ZfEw9KDSCOEvBbXKRBODOILN1PPABmEHhZgnx1yrl5DaSM3rOUkl16_AFzPRfT6d-D-f0nXc7bue0-qgOnntdWfXjmLg4JGEPZ5sSZrCskVy4KT3exqGG8ZAiuNGfmCHq4GR5lAmkFTkZHvqF20Dk",
    alt: "Organic salt body scrub jar",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCuy8KXhx_jxV-3uIvDOlW782WagMgPbW3jkhZz530celhhW4r5yuMcUkPGoqG9zX2_yeHfgZ5iZmZ5NV-oMHQO-ZE-Ls__Fxc4UYnWLC3nR9BPZLTLzRPrc2ZfEw9KDSCOEvBbXKRBODOILN1PPABmEHhZgnx1yrl5DaSM3rOUkl16_AFzPRfT6d-D-f0nXc7bue0-qgOnntdWfXjmLg4JGEPZ5sSZrCskVy4KT3exqGG8ZAiuNGfmCHq4GR5lAmkFTkZHvqF20Dk",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBReIzCHZL3YMw39OXOUkj03Ih6bV8Up6jerilFlGfnXUyl5pM1_htxV7ihsl9U6eShYn2VqwdddQvRtLzLtyZyqxAbtpikqR_z0mUT2ANkJzruDdZYvaV3gyVHyRV0QymxBULBxEO18GcaOltNRCaY8YXzWMXxfku95ROyEA7U6SCCadbS2aAFwIm6JO9y6xWbK_hI8DyilLsIVA498O1oAR6xjVwDlRsWCy1lSxADoVjNWhKwjYt4VkJyMr0x5oFo4Ppw0UKq9gk",
    ],
    isBestSeller: true,
    rating: 5.0,
    reviewCount: 128,
    benefits: ["تقشير لطيف", "غني بالمعادن", "ينشط الدورة الدموية", "مهدئ للبشرة"],
    inStock: true,
    tags: ["مقشرات", "أملاح البحر الميت", "تقشير"],
  },
  {
    id: 3,
    category: "عناية مكثفة",
    categoryEn: "intensive-care",
    title: "زيت الأرغان النقي",
    description: "زيت الأرغان المغربي الأصلي 100% لعلاج مشاكل البشرة والشعر.",
    longDescription: "زيت الأرغان النقي من زايورا مستخرج يدوياً من حبات الأرغان المغربية العضوية. غني بفيتامين E والأحماض الدهنية الأساسية، يعمل على ترطيب البشرة بعمق، تقليل التجاعيد، وتغذية الشعر الجاف والتالف. مناسب للوجه، الجسم، والشعر.",
    price: 180,
    oldPrice: null,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCsPXAk6Medb5sfQpcNT21dA7N45IEtNO5_I29eDVswJefkhFydjOk0Pm4P5ybZfeEQ8Urq7Bi0P1Od5p9bUUWkfJ1eaoM5a_G7ikP1GYChnFYnIfaJOpV5H-5rJeAlVHqry8BVm6FRPS6qYC-AVuLmBOeT0HUPnWrDSRzmfvfHYs-t94r8bCAAmCQ9JyfwHJrgG2wfijHmTpPf1LWtSfQvRPrkP-tK7fEAHQ9TeVmCrHLibStzFNIWM3_VYU4EI3vg92HygFBfmHo",
    alt: "Pure argan oil bottle on stone",
    rating: 4.9,
    reviewCount: 87,
    benefits: ["مضاد للأكسدة", "مرطب عميق", "مغذي للشعر", "يقلل التجاعيد"],
    inStock: true,
    tags: ["زيوت", "أرغان", "عناية بالشعر", "عناية بالبشرة"],
  },
  {
    id: 4,
    category: "المقشرات",
    categoryEn: "scrubs",
    title: "مقشر القهوة الطبيعي",
    description: "قهوة عربية مطحونة مع زيت جوز الهند لتنشيط الدورة الدموية.",
    longDescription: "مقشر القهوة الطبيعي من زايورا مصنوع من حبوب القهوة العربية المطحونة الطازجة وزيت جوز الهند العضوي. يساعد على تنشيط الدورة الدموية، تقليل ظهور السيلوليت، وترك البشرة ناعمة ومشدودة. رائحة القهوة المنعشة تمنحك تجربة استحمام فاخرة.",
    price: 95,
    oldPrice: null,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDLFLnVKLxFBCZropfTi_MduCpq2BqT2_ZccUeIK3zwtkbWeS_ieEckTCbilPNevYiQHtVe3QsEyBgYj6cfnzPhT8kmQgXN5Ox5AXt6whSPUMDAKJKxVH8DEu9C_D2Hf2L6qrzDA0RRp6RgQ-fzlvMAa7hB7UvkgOtzD9pAMeeZ-vB7fPyFuKK3y2RRxl8rB5zXJvLC81OwwFiwpUopp-8iKCZ0iedHXYL_k9LXQtFTSsG9qAWJwRTkKbUbJ9ddmRIFP0FvBQFFSVk",
    alt: "Coffee scrub in brown packaging",
    rating: 4.7,
    reviewCount: 56,
    benefits: ["ينشط الدورة الدموية", "يقلل السيلوليت", "يقشر بلطف", "رائحة منعشة"],
    inStock: true,
    tags: ["مقشرات", "قهوة", "سيلوليت"],
  },
  {
    id: 5,
    category: "عناية بالبشرة",
    categoryEn: "skincare",
    title: "سيروم النضارة العشبي",
    description: "خلاصة الأعشاب النادرة لإعادة الحيوية والنضارة الفورية لبشرتك.",
    longDescription: "سيروم النضارة العشبي من زايورا هو مركز من الأعشاب النادرة والمستخلصات النباتية التي تعيد الحيوية والنضارة للبشرة. يحتوي على خلاصة الورد الدمشقي، البابونج، والصبار لتهدئة البشرة وترطيبها بعمق. مناسب لجميع أنواع البشرة، خاصة البشرة الجافة والمتعبة.",
    price: 210,
    oldPrice: 250,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDoEtUMU1I_1QaCkse0qP4byEuLgY7oDxg2gPdNW2GuJ2lSLSPniSW3GHQ2nn1L_ov36vFufZYQpAHOASbhQ_3k5-889RGja23ZSNDDGvgSFosntbw8HquGMCYaSfKIw3iPJ_YnRgtv6DUazKuCiaBCZLKlRLBn5_JBno72eFVRyLPnCvSUXWhvKR6bYmT07PcyKqecj9MejnQ_gbWD1w-IfBIuzIyBLsHw5YifYQMiu-7vT-KOa-Ho4MIOW-oFzr0gLZ5Ww2711Xk",
    alt: "Herbal serum in dark glass bottle",
    rating: 4.6,
    reviewCount: 34,
    benefits: ["ينعش البشرة", "يهدئ التهيج", "يرطب بعمق", "غني بمضادات الأكسدة"],
    inStock: true,
    tags: ["سيروم", "عناية بالبشرة", "نضارة"],
  },
  {
    id: 6,
    category: "صابون يدوي",
    categoryEn: "soap",
    title: "صابون زبدة الشيا",
    description: "صنع يدوياً بزبدة الشيا الخام وزيوت مهدئة للبشرة الحساسة.",
    longDescription: "صابون زبدة الشيا من زايورا مصنوع يدوياً بطرق تقليدية باستخدام زبدة الشيا الخام العضوية وزيت الزيتون البكر. ينظف البشرة بلطف دون تجريدها من زيوتها الطبيعية، مما يجعله مثالياً للبشرة الجافة والحساسة. معطر بزيوت عطرية طبيعية تمنحك انتعاشاً يدوم طويلاً.",
    price: 45,
    oldPrice: null,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCxrumLR_EKY4mGrXWdHpfF2gMll1qdn55ecggbv1wvG5bo0wtUN8hjg-3FFO-WtPuGrtOMm1A_9igzsNJ4Y4ZZzWt0mXa8LrB1lAWP4Xir7jSHoUYVaA0c2Bcbs1Xj3vQ87ib1RS2b45bb_RTHXnYaMKdq4pM6ByrzNRNuSJ5rT2PzZ1loDZcMvgKurp8FcFONL9fB9EGd7pg2hG5ztmrwEZl4B0JXdo4MvLi4ZLEE4CaM8-_un3rXBNVLAZTdd1XlaCskAqUQPqU",
    alt: "Handmade organic soap bar",
    rating: 4.5,
    reviewCount: 23,
    benefits: ["مرطب", "لطيف على البشرة", "مضاد للالتهابات", "غني بالفيتامينات"],
    inStock: true,
    tags: ["صابون", "يدوي", "زبدة الشيا"],
  },
  {
    id: 7,
    category: "عطور",
    categoryEn: "perfumes",
    title: "عطر العود الملكي",
    description: "عطر شرقي فاخر بنفحات العود والعنبر والورد الدمشقي.",
    longDescription: "عطر العود الملكي من زايورا هو تجربة عطرية فاخرة تجمع بين عبق العود الطبيعي ونفحات العنبر الدافئة والورد الدمشقي. يدوم طويلاً ويمنحك حضوراً مميزاً في كل مناسبة.",
    price: 450,
    oldPrice: 550,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBcb669Ec7dmomaI5gMd821OluZjELZ9NysJBBDDE5miPo8FfqIUtME0xjQ571vcoN1myTMUTR9Zlg_yMO7n_YNPFOSA8T04tOCHyIq2DGp4U-HPwe1VqRjCewUZUjB43SOMCLEYD8IoTeteJrP117a9-F5a63w80D_3k6D3_nyAs8VO8759StzlmReW2e1N2BRPG1r9K6VlcCvaHk1U8aNuA_5xv3Mi5F-dJon9xq7DCo2qxVXcQxX-FFRWRRWZewSaWF_3_B8ReU",
    alt: "Luxury oud perfume bottle",
    isBestSeller: true,
    rating: 4.9,
    reviewCount: 67,
    benefits: ["ثبات طويل", "رائحة فاخرة", "مكونات طبيعية", "زجاجة فاخرة"],
    inStock: true,
    tags: ["عطور", "عود", "عنبر"],
  },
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