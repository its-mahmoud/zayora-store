"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import CartItem from "./CartItem";
import CartSummary from "./CartSummary";
import EmptyCart from "./EmptyCart";

export default function CartPageContent() {
  const { items, getTotalItems } = useCart();

  if (items.length === 0) {
    return <EmptyCart />;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-black text-slate-900 dark:text-white">سلة المشتريات</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">
          لديك {getTotalItems()} منتج{getTotalItems() !== 1 ? "ين" : ""} في سلة التسوق الخاصة بك
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-6">
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}

          <div className="pt-6">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-primary font-bold hover:underline"
            >
              <span className="material-symbols-outlined">arrow_forward</span>
              مواصلة التسوق
            </Link>
          </div>
        </div>

        <div className="lg:col-span-4">
          <CartSummary />
        </div>
      </div>
    </div>
  );
}