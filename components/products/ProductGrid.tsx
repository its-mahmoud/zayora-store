"use client";

import { useState } from "react";
import ProductCard from "./ProductCard";
import { products } from "@/data/products"; // استيراد المنتجات

export default function ProductGrid() {
  const [sortBy, setSortBy] = useState("الأكثر مبيعاً");

  // يمكنك إضافة منطق الترتيب هنا لاحقاً
  const sortedProducts = [...products]; // نسخة من المنتجات

  return (
    <div className="flex-1">
      <div className="flex flex-wrap items-center justify-between mb-6 gap-4">
        <p className="text-sm text-olive-dark/60 dark:text-slate-400">
          عرض <span className="font-bold text-olive-dark dark:text-white">{products.length}</span> من{" "}
          <span className="font-bold text-olive-dark dark:text-white">{products.length}</span> منتج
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
        {sortedProducts.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>

      {/* Pagination - يمكنك تعديلها لاحقاً لتعمل مع عدد المنتجات الفعلي */}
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
        <span className="px-2">...</span>
        <button className="size-10 rounded-full flex items-center justify-center bg-white dark:bg-white/10 border border-olive-dark/10 hover:border-primary transition-all font-bold text-sm">
          3
        </button>
        <button className="size-10 rounded-full flex items-center justify-center bg-white dark:bg-white/10 border border-olive-dark/10 hover:border-primary transition-all">
          <span className="material-symbols-outlined">chevron_left</span>
        </button>
      </div>
    </div>
  );
}