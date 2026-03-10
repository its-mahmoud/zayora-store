"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { products } from "@/data/products"; // استيراد المنتجات الكاملة

interface ProductCardProps {
  id: number;
  category: string;
  title: string;
  description: string;
  price: number;
  image: string;
  alt: string;
  isBestSeller?: boolean;
}

export default function ProductCard({
  id,
  category,
  title,
  description,
  price,
  image,
  alt,
  isBestSeller = false,
}: ProductCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const { addToCart, isInCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    
    // ابحث عن المنتج الكامل من مصدر البيانات
    const fullProduct = products.find(p => p.id === id);
    
    if (fullProduct) {
      addToCart(fullProduct, 1);
      console.log(`✅ تمت إضافة ${fullProduct.title} إلى السلة`);
    } else {
      console.error("❌ المنتج غير موجود");
    }
  };

  return (
    <div className="bg-white dark:bg-background-dark border border-olive-dark/5 dark:border-white/5 rounded-xl overflow-hidden group hover:shadow-xl transition-all duration-300 flex flex-col">
      <Link href={`/products/${id}`} className="relative aspect-[4/5] overflow-hidden block">
        <Image
          src={image}
          alt={alt}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        
        <div className="absolute top-3 left-3 z-20">
          <button
            onClick={(e) => {
              e.preventDefault();
              setIsFavorite(!isFavorite);
            }}
            className={`size-9 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-sm hover:bg-rose-50 transition-colors ${
              isFavorite ? 'text-rose-500' : 'text-slate-400'
            }`}
          >
            <span className="material-symbols-outlined text-[20px]">
              favorite
            </span>
          </button>
        </div>

        {isBestSeller && (
          <div className="absolute top-3 right-3 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase">
            الأكثر مبيعاً
          </div>
        )}

        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <span className="bg-primary text-white px-6 py-2 rounded-full font-bold text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform">
            سريع
          </span>
        </div>
      </Link>

      <div className="p-4 flex flex-col flex-1">
        <Link href={`/products/${id}`}>
          <p className="text-[10px] text-primary font-bold uppercase tracking-widest mb-1 hover:text-primary/80 transition-colors">
            {category}
          </p>
        </Link>
        <Link href={`/products/${id}`}>
          <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors hover:text-primary">
            {title}
          </h3>
        </Link>
        <p className="text-xs text-olive-dark/60 dark:text-slate-400 mb-4 line-clamp-2">
          {description}
        </p>
        
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-olive-dark/5 dark:border-white/5">
          <span className="text-xl font-bold text-olive-dark dark:text-white">
            {price} <small className="text-sm font-normal">شيكل</small>
          </span>
          <button 
  onClick={handleAddToCart}
  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-all ${
    isInCart(id)
      ? 'bg-primary text-white dark:text-slate-900 cursor-default'
      : 'bg-primary text-white dark:bg-primary dark:text-slate-900 hover:bg-primary/90'
  }`}
>
  <span className="material-symbols-outlined text-[18px]">shopping_cart</span>
  {isInCart(id) ? '✓ تمت الإضافة' : 'أضف للسلة'}
</button>
        </div>
      </div>
    </div>
  );
}