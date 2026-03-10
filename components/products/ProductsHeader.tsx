"use client";

import Link from "next/link";
import { useState } from "react";

export default function ProductsHeader() {
  const [cartCount] = useState(2);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-olive-dark/10 bg-cream-soft/80 backdrop-blur-md dark:bg-background-dark/80 px-4 md:px-10 lg:px-40 py-4">
      <div className="flex items-center justify-between gap-8 max-w-[1280px] mx-auto">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-white">
              <span className="material-symbols-outlined">eco</span>
            </div>
            <h1 className="text-xl font-extrabold tracking-tight text-olive-dark dark:text-primary">
              زايورا
            </h1>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm font-semibold hover:text-primary transition-colors">
              الرئيسية
            </Link>
            <Link href="/products" className="text-sm font-semibold text-primary">
              منتجاتنا
            </Link>
            <Link href="/about" className="text-sm font-semibold hover:text-primary transition-colors">
              قصتنا
            </Link>
            <Link href="/contact" className="text-sm font-semibold hover:text-primary transition-colors">
              اتصل بنا
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center bg-olive-dark/5 dark:bg-white/10 rounded-full px-4 py-1.5 border border-transparent focus-within:border-primary transition-all">
            <span className="material-symbols-outlined text-olive-dark/60 dark:text-slate-400 text-xl">
              search
            </span>
            <input
              type="text"
              placeholder="ابحث عن منتج..."
              className="bg-transparent border-none focus:ring-0 text-sm w-48 text-right"
            />
          </div>
          <div className="flex gap-2">
            <button className="p-2 rounded-full hover:bg-olive-dark/5 dark:hover:bg-white/10 transition-colors relative">
              <span className="material-symbols-outlined">shopping_bag</span>
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 size-4 bg-primary text-white text-[10px] rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button className="p-2 rounded-full hover:bg-olive-dark/5 dark:hover:bg-white/10 transition-colors">
              <span className="material-symbols-outlined">person</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}