"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import Image from "next/image";

export default function CartSummary() {
  const { getSubtotal } = useCart();
  const [discountCode, setDiscountCode] = useState("");
  const subtotal = getSubtotal();

  const handleApplyDiscount = () => {
    // هنا منطق تطبيق كود الخصم
    console.log("Applying discount code:", discountCode);
  };

  const handleCheckout = () => {
    // هنا منطق إتمام الشراء
    console.log("Proceeding to checkout");
  };

  return (
    <div className="bg-white dark:bg-slate-900/50 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 sticky top-28">
      <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">ملخص الطلب</h2>
      
      <div className="space-y-4 mb-8">
        <div className="flex justify-between items-center">
          <span className="text-slate-500 dark:text-slate-400">المجموع الفرعي</span>
          <span className="font-bold">{subtotal} شيكل</span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-slate-500 dark:text-slate-400">الشحن</span>
          <span className="text-primary font-bold">مجاني</span>
        </div>
        
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <span className="text-xl font-bold">الإجمالي</span>
          <span className="text-2xl font-black text-primary">{subtotal} شيكل</span>
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
          كود الخصم
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={discountCode}
            onChange={(e) => setDiscountCode(e.target.value)}
            className="flex-grow bg-background-light dark:bg-slate-800 border-none rounded-lg focus:ring-primary text-sm"
            placeholder="أدخل الكود هنا"
          />
          <button
            onClick={handleApplyDiscount}
            className="bg-slate-900 dark:bg-primary text-white dark:text-slate-900 px-4 py-2 rounded-lg font-bold text-sm hover:opacity-90 transition-opacity"
          >
            تطبيق
          </button>
        </div>
      </div>

      <button
        onClick={handleCheckout}
        className="w-full bg-primary hover:bg-primary/90 text-white dark:text-slate-900 py-4 rounded-xl font-black text-lg shadow-lg shadow-primary/20 transition-all transform hover:-translate-y-1"
      >
        إتمام الشراء
      </button>

      <div className="mt-8 flex justify-center gap-4 opacity-50 grayscale hover:grayscale-0 transition-all">
        <Image
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZAAirB93xCmB4WqpMEBnPMXe2WwgradrgBzt0_hLdDljrWnmAZ2xXtVxQ_c4lsUJyChffG7tmAGjIILgIdpJ-Dl49GVII9hQZ7UCpydO32DPpwEsz020nqD5Moh4jARrdAFAqphM0lgJ_0nBzH0G8JjSrgM6CS0I6Q2jjtnGQtfH6d9flHp_5lzGq3jOmM5KKJx9Dup4A7ke-wQ3CP7RQWCXHLqaV788rSug7xh41Ew_WRMy8F8G8pb3LwhmJqeiwnjyH8N1GcCY"
          alt="Visa"
          width={40}
          height={24}
          className="h-6 w-auto"
        />
        <Image
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDpD8kjerY7LKCMIrv6zzn8UyT4E7Te8hrOy4MfJgkKrIk7rBd7Xtl5fHPsFw30-c1O2cTC70uXqy3XotPUDkg_wnMh0oGBydh0ube4rrjwIxyO45qn5ThDdViIocF6gzbm0pjgtCwO0kFfBU1x6Rg7SLCR1DlmbziuqcghKX0A2vKBjvsv0YpGXNU_0ufoKdcWRbObfQJIfZKvLQb77C60yZgW15hWlTjo0scgHS3mm1ssqq8HEDorXxXiAQbeCOklM2LvD6s09CQ"
          alt="Mastercard"
          width={40}
          height={24}
          className="h-6 w-auto"
        />
        <Image
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHAuzNDEL90nxC7zFinND9PV_OWTbv5sycs_lDVgP5RTirvn1XnFMQkAm_u5cXJd4zCQzY6paHvaNLhq3HD8f5Mx0vCJTfKIPQFvdRbhOhSF1TMxl_2KDfnMWRdhM_cfNKQ5K9ZmVFmiIUj08RmXzRbjAVBOcK9HwBQLgdN2FHriIEoT_CalMAJxENQ-jJysxxA2YVe7YlVhIwCGqQHfvcz44cO2lORAX0wUWj-OcmNkB8uQ_DCt8XVUSvRQ5_i5pn88PB6dmzNz0"
          alt="Mada"
          width={40}
          height={24}
          className="h-6 w-auto"
        />
        <Image
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8gyXY2Z9I9xs2NJx8QPnfNAsrDAA6376lM7jHtffba6ZDRG3cb2VdHBmD2QwV9m9tlN0qFagZy0GgQwnxoFp35V1h-4w9B0DSxY_zoXFY_d2W4LdQkN2XkFute8gXePuqdTrySAZEus9OI2q3-mYbq2iP4y-PIYFCk5VMY3UtNpchrH2URZX3sbloPuV7vI9iPiUdq_Lop9K1glL9Fh8EWLen9SSUiwb1-cYU6gc7W_5zjCATnArVL5kK1478dI6xVvY5pVRE6kE"
          alt="Apple Pay"
          width={40}
          height={24}
          className="h-6 w-auto"
        />
      </div>
    </div>
  );
}