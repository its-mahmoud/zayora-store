import Link from "next/link";

export default function ProductsFooter() {
  return (
    <footer className="bg-olive-dark text-white py-16 px-4 md:px-10 lg:px-40 mt-20">
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="size-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="material-symbols-outlined text-white">eco</span>
              </div>
              <h2 className="text-2xl font-extrabold tracking-tight">زايورا</h2>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">
              نؤمن في زايورا بقوة الطبيعة. نختار أفضل المكونات العضوية لنقدم لكِ منتجات عناية فاخرة
              تعيد لبشرتك حيويتها ونضارتها الطبيعية.
            </p>
            <div className="flex gap-4">
              <Link
                href="#"
                className="size-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"
              >
                <span className="material-symbols-outlined">social_leaderboard</span>
              </Link>
              <Link
                href="#"
                className="size-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors"
              >
                <span className="material-symbols-outlined">share</span>
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6 border-b border-primary/30 pb-2 inline-block">
              روابط سريعة
            </h4>
            <ul className="space-y-4 text-slate-300 text-sm">
              <li>
                <Link href="/about" className="hover:text-primary transition-colors">
                  عن زايورا
                </Link>
              </li>
              <li>
                <Link href="/products/new" className="hover:text-primary transition-colors">
                  أحدث المنتجات
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="hover:text-primary transition-colors">
                  سياسة الشحن
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-primary transition-colors">
                  الأسئلة الشائعة
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-6 border-b border-primary/30 pb-2 inline-block">
              التواصل
            </h4>
            <ul className="space-y-4 text-slate-300 text-sm">
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">location_on</span>
                <span>الرياض، المملكة العربية السعودية</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">call</span>
                <span>+966 500 000 000</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">mail</span>
                <span>info@zayora.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold text-lg mb-6 border-b border-primary/30 pb-2 inline-block">
              النشرة البريدية
            </h4>
            <p className="text-slate-300 text-sm mb-4">
              اشتركِ للحصول على آخر العروض والخصومات
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="بريدك الإلكتروني"
                className="flex-1 bg-white/5 border-none rounded-r-lg focus:ring-1 focus:ring-primary text-sm px-4"
              />
              <button className="bg-primary text-white px-4 py-2 rounded-l-lg hover:bg-primary/90 transition-colors">
                اشترك
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 text-center text-slate-400 text-sm">
          <p>© 2024 زايورا لمنتجات العناية الطبيعية. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}