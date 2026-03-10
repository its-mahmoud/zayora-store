import Link from "next/link";

export default function EmptyCart() {
  return (
    <div className="text-center py-16">
      <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-primary/10 text-primary mb-6">
        <span className="material-symbols-outlined text-5xl">shopping_cart</span>
      </div>
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
        سلة التسوق فارغة
      </h2>
      <p className="text-slate-500 dark:text-slate-400 mb-8">
        لم تقم بإضافة أي منتجات إلى السلة بعد
      </p>
      <Link
        href="/products"
        className="inline-flex items-center gap-2 bg-primary text-white dark:text-slate-900 px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-primary/20 transition-all hover:-translate-y-1"
      >
        <span className="material-symbols-outlined">arrow_forward</span>
        تسوق الآن
      </Link>
    </div>
  );
}