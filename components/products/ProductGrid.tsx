"use client";

import { useState } from "react";
import ProductCard from "./ProductCard";

const products = [
  {
    id: 1,
    category: "زيوت طبيعية",
    title: "زيت الجسم الفاخر",
    description: "خلاصة الزيوت العضوية لترطيب عميق وبشرة حريرية تدوم طوال اليوم.",
    price: 150,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuClAOmzmjt9R5q6-xJfpLtEF5gvn6zBTQ8Ve2TjogV5HTWQ6Ru7BaxO5LJm0gMbUJoPLObBO3VdJRCNLNLxDZVIwkOhsOo18C8ij11hOkqfKB6K2id6n6-ZLL-Fhu-RPIPlJRrUzSD0wG4nvVQ808z9pen5NDUP3Dyth7u6aLyrBxW3etiAPiCLC5u2XQzjA6y3dP6sGG-N2G53Bx7kWSRcqFtDiyHPwHP4pTJlrVs_kuhRDRQzwc9W5yZ6HU3XWve5VUB8Yhcv0io",
    alt: "Golden organic body oil bottle",
  },
  {
    id: 2,
    category: "المقشرات",
    title: "مقشر مجدد للجسم",
    description: "بمزيج من أملاح البحر الميت وزيت اللوز لتقشير لطيف وتغذية فائقة.",
    price: 120,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCuy8KXhx_jxV-3uIvDOlW782WagMgPbW3jkhZz530celhhW4r5yuMcUkPGoqG9zX2_yeHfgZ5iZmZ5NV-oMHQO-ZE-Ls__Fxc4UYnWLC3nR9BPZLTLzRPrc2ZfEw9KDSCOEvBbXKRBODOILN1PPABmEHhZgnx1yrl5DaSM3rOUkl16_AFzPRfT6d-D-f0nXc7bue0-qgOnntdWfXjmLg4JGEPZ5sSZrCskVy4KT3exqGG8ZAiuNGfmCHq4GR5lAmkFTkZHvqF20Dk",
    alt: "Organic salt body scrub jar",
    isBestSeller: true,
  },
  {
    id: 3,
    category: "عناية مكثفة",
    title: "زيت الأرغان النقي",
    description: "زيت الأرغان المغربي الأصلي 100% لعلاج مشاكل البشرة والشعر.",
    price: 180,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCsPXAk6Medb5sfQpcNT21dA7N45IEtNO5_I29eDVswJefkhFydjOk0Pm4P5ybZfeEQ8Urq7Bi0P1Od5p9bUUWkfJ1eaoM5a_G7ikP1GYChnFYnIfaJOpV5H-5rJeAlVHqry8BVm6FRPS6qYC-AVuLmBOeT0HUPnWrDSRzmfvfHYs-t94r8bCAAmCQ9JyfwHJrgG2wfijHmTpPf1LWtSfQvRPrkP-tK7fEAHQ9TeVmCrHLibStzFNIWM3_VYU4EI3vg92HygFBfmHo",
    alt: "Pure argan oil bottle on stone",
  },
  {
    id: 4,
    category: "المقشرات",
    title: "مقشر القهوة الطبيعي",
    description: "قهوة عربية مطحونة مع زيت جوز الهند لتنشيط الدورة الدموية.",
    price: 95,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDLFLnVKLxFBCZropfTi_MduCpq2BqT2_ZccUeIK3zwtkbWeS_ieEckTCbilPNevYiQHtVe3QsEyBgYj6cfnzPhT8kmQgXN5Ox5AXt6whSPUMDAKJKxVH8DEu9C_D2Hf2L6qrzDA0RRp6RgQ-fzlvMAa7hB7UvkgOtzD9pAMeeZ-vB7fPyFuKK3y2RRxl8rB5zXJvLC81OwwFiwpUopp-8iKCZ0iedHXYL_k9LXQtFTSsG9qAWJwRTkKbUbJ9ddmRIFP0FvBQFFSVk",
    alt: "Coffee scrub in brown packaging",
  },
  {
    id: 5,
    category: "عناية بالبشرة",
    title: "سيروم النضارة العشبي",
    description: "خلاصة الأعشاب النادرة لإعادة الحيوية والنضارة الفورية لبشرتك.",
    price: 210,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDoEtUMU1I_1QaCkse0qP4byEuLgY7oDxg2gPdNW2GuJ2lSLSPniSW3GHQ2nn1L_ov36vFufZYQpAHOASbhQ_3k5-889RGja23ZSNDDGvgSFosntbw8HquGMCYaSfKIw3iPJ_YnRgtv6DUazKuCiaBCZLKlRLBn5_JBno72eFVRyLPnCvSUXWhvKR6bYmT07PcyKqecj9MejnQ_gbWD1w-IfBIuzIyBLsHw5YifYQMiu-7vT-KOa-Ho4MIOW-oFzr0gLZ5Ww2711Xk",
    alt: "Herbal serum in dark glass bottle",
  },
  {
    id: 6,
    category: "صابون يدوي",
    title: "صابون زبدة الشيا",
    description: "صنع يدوياً بزبدة الشيا الخام وزيوت مهدئة للبشرة الحساسة.",
    price: 45,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCxrumLR_EKY4mGrXWdHpfF2gMll1qdn55ecggbv1wvG5bo0wtUN8hjg-3FFO-WtPuGrtOMm1A_9igzsNJ4Y4ZZzWt0mXa8LrB1lAWP4Xir7jSHoUYVaA0c2Bcbs1Xj3vQ87ib1RS2b45bb_RTHXnYaMKdq4pM6ByrzNRNuSJ5rT2PzZ1loDZcMvgKurp8FcFONL9fB9EGd7pg2hG5ztmrwEZl4B0JXdo4MvLi4ZLEE4CaM8-_un3rXBNVLAZTdd1XlaCskAqUQPqU",
    alt: "Handmade organic soap bar",
  },
];

export default function ProductGrid() {
  const [sortBy, setSortBy] = useState("الأكثر مبيعاً");

  return (
    <div className="flex-1">
      <div className="flex flex-wrap items-center justify-between mb-6 gap-4">
        <p className="text-sm text-olive-dark/60 dark:text-slate-400">
          عرض <span className="font-bold text-olive-dark dark:text-white">12</span> من{" "}
          <span className="font-bold text-olive-dark dark:text-white">45</span> منتج
        </p>
        
        <div className="flex items-center gap-3">
          <span className="text-sm">ترتيب حسب:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="text-sm rounded-lg border-olive-dark/10 dark:bg-background-dark focus:border-primary focus:ring-primary py-1 pr-8"
          >
            <option>الأكثر مبيعاً</option>
            <option>الأحدث</option>
            <option>السعر: من الأقل للأعلى</option>
            <option>السعر: من الأعلى للأقل</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-center gap-2 mt-12">
        <button className="size-10 rounded-full flex items-center justify-center bg-white dark:bg-white/10 border border-olive-dark/10 hover:border-primary transition-all">
          <span className="material-symbols-outlined">chevron_right</span>
        </button>
        <button className="size-10 rounded-full flex items-center justify-center bg-primary text-white font-bold text-sm">
          1
        </button>
        <button className="size-10 rounded-full flex items-center justify-center bg-white dark:bg-white/10 border border-olive-dark/10 hover:border-primary transition-all font-bold text-sm">
          2
        </button>
        <button className="size-10 rounded-full flex items-center justify-center bg-white dark:bg-white/10 border border-olive-dark/10 hover:border-primary transition-all font-bold text-sm">
          3
        </button>
        <span className="px-2">...</span>
        <button className="size-10 rounded-full flex items-center justify-center bg-white dark:bg-white/10 border border-olive-dark/10 hover:border-primary transition-all font-bold text-sm">
          8
        </button>
        <button className="size-10 rounded-full flex items-center justify-center bg-white dark:bg-white/10 border border-olive-dark/10 hover:border-primary transition-all">
          <span className="material-symbols-outlined">chevron_left</span>
        </button>
      </div>
    </div>
  );
}