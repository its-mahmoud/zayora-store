"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { getProductById } from "@/data/products";

export default function ProductBreadcrumb() {
  const params = useParams();
  const productId = parseInt(params.id as string);
  const product = getProductById(productId);

  if (!product) return null;

  return (
    <nav className="mb-8 flex items-center gap-2 text-sm text-slate-500">
      <Link href="/" className="hover:text-brand-olive transition-colors">
        الرئيسية
      </Link>
      <span className="material-symbols-outlined text-xs">chevron_left</span>
      
      <Link 
        href={`/products?category=${product.categoryEn || product.category}`} 
        className="hover:text-brand-olive transition-colors"
      >
        {product.category}
      </Link>
      <span className="material-symbols-outlined text-xs">chevron_left</span>
      
      <span className="font-medium text-brand-olive line-clamp-1 max-w-[200px] md:max-w-md">
        {product.title}
      </span>
    </nav>
  );
}