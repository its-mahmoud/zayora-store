"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";

export default function Header() {
  const pathname = usePathname();
  const { getTotalItems } = useCart();
  const cartCount = getTotalItems();

  const isActive = (path: string) => {
    return pathname === path;
  };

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

          {/* Desktop Nav - مع خط تحت النشط */}
          <nav className="hidden md:flex items-center gap-10">
            <Link 
              href="/" 
              className={`relative text-lg font-medium transition-colors ${
                isActive('/') 
                  ? 'text-primary after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-primary after:rounded-full' 
                  : 'hover:text-primary'
              }`}
            >
              الرئيسية
            </Link>
            <Link 
              href="/products" 
              className={`relative text-lg font-medium transition-colors ${
                isActive('/products') 
                  ? 'text-primary after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-primary after:rounded-full' 
                  : 'hover:text-primary'
              }`}
            >
              المنتجات
            </Link>
            <Link 
              href="/about" 
              className={`relative text-lg font-medium transition-colors ${
                isActive('/about') 
                  ? 'text-primary after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-primary after:rounded-full' 
                  : 'hover:text-primary'
              }`}
            >
              قصتنا
            </Link>
            <Link 
              href="/contact" 
              className={`relative text-lg font-medium transition-colors ${
                isActive('/contact') 
                  ? 'text-primary after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-primary after:rounded-full' 
                  : 'hover:text-primary'
              }`}
            >
              اتصل بنا
            </Link>
          </nav>

          {/* Icons - كما هي */}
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

            <Link href="/cart">
              <button className="p-2 hover:bg-olive-100 dark:hover:bg-olive-900 rounded-full transition-colors relative">
                <span className="material-symbols-outlined">shopping_bag</span>
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 bg-primary text-[10px] text-white font-bold w-4 h-4 flex items-center justify-center rounded-full">
                    {cartCount}
                  </span>
                )}
              </button>
            </Link>

            <button className="p-2 hover:bg-olive-100 dark:hover:bg-olive-900 rounded-full transition-colors">
              <span className="material-symbols-outlined">person</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}