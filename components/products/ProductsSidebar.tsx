"use client";

import { useState } from "react";

export default function ProductsSidebar() {
  const [priceRange, setPriceRange] = useState(250);
  const [categories, setCategories] = useState({
    oils: false,
    scrubs: true,
    skincare: false,
    gifts: false,
  });

  return (
    <aside className="w-full lg:w-64 space-y-8">
      <div>
        <h3 className="font-bold text-lg mb-4 border-r-4 border-primary pr-3">التصنيفات</h3>
        <div className="space-y-2">
          <label className="flex items-center gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={categories.oils}
              onChange={(e) => setCategories({ ...categories, oils: e.target.checked })}
              className="rounded border-olive-dark/20 text-primary focus:ring-primary"
            />
            <span className="text-sm group-hover:text-primary transition-colors">زيوت الجسم (12)</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={categories.scrubs}
              onChange={(e) => setCategories({ ...categories, scrubs: e.target.checked })}
              className="rounded border-olive-dark/20 text-primary focus:ring-primary"
            />
            <span className={`text-sm group-hover:text-primary transition-colors ${categories.scrubs ? 'text-primary font-medium' : ''}`}>
              المقشرات الطبيعية (8)
            </span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={categories.skincare}
              onChange={(e) => setCategories({ ...categories, skincare: e.target.checked })}
              className="rounded border-olive-dark/20 text-primary focus:ring-primary"
            />
            <span className="text-sm group-hover:text-primary transition-colors">عناية بالبشرة (15)</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer group">
            <input
              type="checkbox"
              checked={categories.gifts}
              onChange={(e) => setCategories({ ...categories, gifts: e.target.checked })}
              className="rounded border-olive-dark/20 text-primary focus:ring-primary"
            />
            <span className="text-sm group-hover:text-primary transition-colors">مجموعات الهدايا (5)</span>
          </label>
        </div>
      </div>

      <div>
        <h3 className="font-bold text-lg mb-4 border-r-4 border-primary pr-3">السعر</h3>
        <input
          type="range"
          min="0"
          max="500"
          value={priceRange}
          onChange={(e) => setPriceRange(parseInt(e.target.value))}
          className="w-full accent-primary"
        />
        <div className="flex justify-between mt-2 text-xs text-olive-dark/60 dark:text-slate-400">
          <span>0 ريال</span>
          <span>{priceRange} ريال</span>
          <span>500 ريال</span>
        </div>
      </div>

      <div className="p-6 bg-primary/10 rounded-xl border border-primary/20">
        <h4 className="font-bold text-primary mb-2">عرض خاص!</h4>
        <p className="text-xs leading-relaxed text-olive-dark dark:text-slate-300">
          خصم 20% على جميع المقشرات الطبيعية لفترة محدودة
        </p>
      </div>
    </aside>
  );
}