"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { products } from "@/data/products";

interface ProductInfoProps {
  id: number; // أضفنا id
  title: string;
  price: number;
  description: string;
  rating: number;
  reviewCount: number;
  isBestSeller?: boolean;
}

export default function ProductInfo({
  id, // استقبل id
  title,
  price,
  description,
  rating,
  reviewCount,
  isBestSeller = true,
}: ProductInfoProps) {
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const { addToCart, isInCart } = useCart();

  const benefits = [
    { icon: "eco", text: "مكونات طبيعية 100%" },
    { icon: "cruelty_free", text: "لم يجرب على الحيوانات" },
    { icon: "clean_hands", text: "خالي من البارابين" },
    { icon: "local_shipping", text: "شحن سريع مجاني" },
  ];

  const handleQuantityChange = (type: "increment" | "decrement") => {
    if (type === "increment") {
      setQuantity(prev => prev + 1);
    } else {
      setQuantity(prev => (prev > 1 ? prev - 1 : 1));
    }
  };

  const handleAddToCart = () => {
    // ابحث عن المنتج الكامل من مصدر البيانات
    const fullProduct = products.find(p => p.id === id);
    
    if (fullProduct) {
      addToCart(fullProduct, quantity);
      console.log(`✅ تمت إضافة ${fullProduct.title} (الكمية: ${quantity}) إلى السلة`);
    } else {
      console.error("❌ المنتج غير موجود");
    }
  };

  return (
    <div className="order-2 lg:order-1 flex flex-col justify-center">
      {isBestSeller && (
        <div className="mb-2 inline-flex items-center gap-1 rounded-full bg-brand-gold/10 px-3 py-1 text-xs font-bold text-brand-gold uppercase tracking-wider">
          <span className="material-symbols-outlined text-xs">star</span>
          الأكثر مبيعاً
        </div>
      )}

      <h2 className="text-4xl font-bold text-brand-olive leading-tight mb-4">{title}</h2>

      <div className="flex items-center gap-4 mb-6">
        <span className="text-3xl font-bold text-slate-900">{price} شيكل</span>
        <div className="flex items-center gap-1 text-brand-gold">
          {[...Array(5)].map((_, i) => (
            <span key={i} className="material-symbols-outlined text-sm">
              star
            </span>
          ))}
          <span className="mr-2 text-sm font-medium text-slate-500">({reviewCount} تقييم)</span>
        </div>
      </div>

      <p className="text-lg text-slate-600 mb-8 leading-relaxed">{description}</p>

      {/* Key Benefits */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        {benefits.map((benefit, index) => (
          <div
            key={index}
            className="flex items-center gap-3 p-3 rounded-xl border border-brand-olive/10 bg-white/50"
          >
            <span className="material-symbols-outlined text-brand-olive">{benefit.icon}</span>
            <span className="text-sm font-medium">{benefit.text}</span>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex items-center rounded-lg border border-slate-200 bg-white px-2">
          <button
            onClick={() => handleQuantityChange("increment")}
            className="p-2 hover:text-primary"
          >
            <span className="material-symbols-outlined">add</span>
          </button>
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
            className="w-12 border-none text-center focus:ring-0"
            min="1"
          />
          <button
            onClick={() => handleQuantityChange("decrement")}
            className="p-2 hover:text-primary"
          >
            <span className="material-symbols-outlined">remove</span>
          </button>
        </div>

        <button
          onClick={handleAddToCart}
          className={`flex-1 rounded-lg py-4 text-center font-bold text-white shadow-lg transition-all flex items-center justify-center gap-2 ${
            isInCart(id)
              ? 'bg-primary cursor-default'
              : 'bg-brand-olive hover:bg-brand-olive/90'
          }`}
        >
          <span className="material-symbols-outlined">shopping_cart</span>
          {isInCart(id) ? '✓ تمت الإضافة إلى السلة' : 'أضف إلى السلة'}
        </button>

        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className={`rounded-lg border border-brand-olive/20 p-4 transition-colors ${
            isFavorite ? 'bg-rose-50 border-rose-200' : 'hover:bg-brand-olive/5'
          }`}
        >
          <span
            className={`material-symbols-outlined ${
              isFavorite ? 'text-rose-500' : 'text-brand-olive'
            }`}
          >
            favorite
          </span>
        </button>
      </div>

      {/* رسالة تأكيد صغيرة (اختياري) */}
      {isInCart(id) && (
        <div className="mt-4 text-sm text-primary flex items-center gap-2">
          <span className="material-symbols-outlined text-lg">check_circle</span>
          هذا المنتج موجود في سلة التسوق الخاصة بك
        </div>
      )}
    </div>
  );
}