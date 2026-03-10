"use client";

import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [cartCount] = useState(2); // This would come from your cart state

  return (
    <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-olive-100 dark:border-olive-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="text-primary">
              <span className="material-symbols-outlined text-4xl">eco</span>
            </div>
            <h1 className="text-2xl font-black tracking-tight text-olive-900 dark:text-olive-50">
              زايورا
            </h1>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10">
            <Link href="/" className="text-lg font-medium hover:text-primary transition-colors">
              الرئيسية
            </Link>
            <Link href="/products" className="text-lg font-medium hover:text-primary transition-colors">
              المنتجات
            </Link>
            <Link href="/about" className="text-lg font-medium hover:text-primary transition-colors">
              قصتنا
            </Link>
            <Link href="/contact" className="text-lg font-medium hover:text-primary transition-colors">
              اتصل بنا
            </Link>
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-4">
            <div className="relative hidden sm:block">
              <input
                type="text"
                placeholder="بحث..."
                className="bg-olive-50 dark:bg-olive-900/30 border-none rounded-full py-2 pr-10 pl-4 focus:ring-2 focus:ring-primary w-48 text-sm"
              />
              <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-olive-400">
                search
              </span>
            </div>

            <button className="p-2 hover:bg-olive-100 dark:hover:bg-olive-900 rounded-full transition-colors relative">
              <span className="material-symbols-outlined">shopping_bag</span>
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 bg-primary text-[10px] text-white font-bold w-4 h-4 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </button>

            <button className="p-2 hover:bg-olive-100 dark:hover:bg-olive-900 rounded-full transition-colors">
              <span className="material-symbols-outlined">person</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}