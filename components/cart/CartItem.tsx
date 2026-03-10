"use client";

import Image from "next/image";
import { CartItem as CartItemType } from "@/context/CartContext";
import { useCart } from "@/context/CartContext";

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCart();

  const handleIncrement = () => {
    updateQuantity(item.id, item.quantity + 1);
  };

  const handleDecrement = () => {
    updateQuantity(item.id, item.quantity - 1);
  };

  const handleRemove = () => {
    removeFromCart(item.id);
  };

  return (
    <div className="bg-white dark:bg-slate-900/50 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col md:flex-row items-center gap-6">
      <div className="w-32 h-32 rounded-xl bg-background-light overflow-hidden flex-shrink-0">
        <Image
          src={item.image}
          alt={item.alt}
          width={128}
          height={128}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex-grow text-center md:text-right">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">{item.title}</h3>
        <p className="text-primary font-semibold mt-1">{item.price} ريال</p>
        
        <div className="mt-4 flex items-center justify-center md:justify-start gap-4">
          <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden bg-background-light dark:bg-slate-800">
            <button 
              onClick={handleDecrement}
              className="px-3 py-1 hover:bg-primary/10 transition-colors"
              disabled={item.quantity <= 1}
            >
              <span className="material-symbols-outlined text-sm">remove</span>
            </button>
            <span className="px-4 font-bold min-w-[40px] text-center">{item.quantity}</span>
            <button 
              onClick={handleIncrement}
              className="px-3 py-1 hover:bg-primary/10 transition-colors"
            >
              <span className="material-symbols-outlined text-sm">add</span>
            </button>
          </div>
          
          <button 
            onClick={handleRemove}
            className="text-red-500 hover:text-red-700 flex items-center gap-1 text-sm font-medium"
          >
            <span className="material-symbols-outlined text-lg">delete</span>
            إزالة
          </button>
        </div>
      </div>

      <div className="md:text-left min-w-[120px]">
        <p className="text-sm text-slate-400">المجموع</p>
        <p className="text-xl font-bold text-slate-900 dark:text-white">
          {item.price * item.quantity} ريال
        </p>
      </div>
    </div>
  );
}