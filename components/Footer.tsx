import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-olive-50 dark:bg-olive-950 pt-20 pb-10 border-t border-olive-100 dark:border-olive-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 text-olive-900 dark:text-olive-50">
              <span className="material-symbols-outlined text-3xl text-primary">eco</span>
              <h2 className="text-2xl font-black tracking-tight">زايورا</h2>
            </div>
            <p className="text-olive-700 dark:text-olive-300 leading-relaxed">
              نحن نؤمن بأن الجمال الحقيقي يبدأ من الطبيعة. نختار أفضل المكونات الطبيعية من أرضنا
              لنقدم لكِ عناية لا تضاهى.
            </p>
            <div className="flex gap-4">
              <Link
                href="#"
                className="w-10 h-10 bg-white dark:bg-olive-900 rounded-full flex items-center justify-center text-olive-600 hover:text-primary shadow-sm transition-all"
              >
                <span className="material-symbols-outlined">public</span>
              </Link>
              <Link
                href="#"
                className="w-10 h-10 bg-white dark:bg-olive-900 rounded-full flex items-center justify-center text-olive-600 hover:text-primary shadow-sm transition-all"
              >
                <span className="material-symbols-outlined">share</span>
              </Link>
              <Link
                href="#"
                className="w-10 h-10 bg-white dark:bg-olive-900 rounded-full flex items-center justify-center text-olive-600 hover:text-primary shadow-sm transition-all"
              >
                <span className="material-symbols-outlined">photo_camera</span>
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-black mb-8">روابط سريعة</h4>
            <ul className="space-y-4 text-olive-700 dark:text-olive-300">
              <li>
                <Link href="/products/bestsellers" className="hover:text-primary transition-colors">
                  المنتجات الأكثر مبيعاً
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary transition-colors">
                  عن زايورا
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-primary transition-colors">
                  الأسئلة المتكررة
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-primary transition-colors">
                  المدونة
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-black mb-8">الدعم والمساعدة</h4>
            <ul className="space-y-4 text-olive-700 dark:text-olive-300">
              <li>
                <Link href="/shipping" className="hover:text-primary transition-colors">
                  سياسة الشحن
                </Link>
              </li>
              <li>
                <Link href="/returns" className="hover:text-primary transition-colors">
                  سياسة الاستبدال
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-primary transition-colors">
                  الشروط والأحكام
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition-colors">
                  اتصل بنا
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-black mb-8">تواصلوا معنا</h4>
            <ul className="space-y-4 text-olive-700 dark:text-olive-300">
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">location_on</span>
                <span>الرياض، المملكة العربية السعودية</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">mail</span>
                <span>hello@zayora.com</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary">call</span>
                <span>+966 500 000 000</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-olive-200 dark:border-olive-900 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-olive-500">
          <p>© 2024 زايورا. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}