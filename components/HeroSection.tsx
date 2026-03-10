import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative h-[85vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQxOblbx25oTapEuTnpHNwtnsmJs_be_jHokNPck5RUDEaK4Pnu7Ri18po40f-tiM9CHwfabAkqW0SMwTKLDPjlhg4ZTYT-SHDero1RwxgPwqxwD__EjBghlaNLocPo8pKlPpRgThJYnE6rSPcH5CElj040F1gw-PKK7P-99lIKQDoSGdOmsrxgrjcmKq3lFnN38-wyHjXg-V-UsdcPTHkDsgNxyDgjvDzudGXBysZgfHMJ4Dc6iSqzZxTqCblCoCh_phRIx8S7ak"
          alt="Luxury skincare bottles on natural stone background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-l from-black/60 via-black/30 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-right">
        <div className="max-w-2xl mr-auto lg:mr-0">
          <span className="inline-block px-4 py-1 rounded-full bg-primary/20 text-primary font-bold text-sm mb-6 border border-primary/30">
            جديدنا: مجموعة البحر الميت
          </span>

          <h2 className="text-5xl md:text-7xl font-black text-white leading-[1.1] mb-6 space-y-4">
            <span>زايورا: ابدأ من جذورك،</span>
            <span className="text-primary block">لتتألق أكثر</span>
          </h2>

          <p className="text-xl text-slate-100 mb-10 leading-relaxed font-light">
            منتجات طبيعية مستخلصة من خيرات الأرض، أملاح البحر الميت، زيت
            الزيتون، والزيوت الطبيعية النقية لجمال يدوم.
          </p>

          <div className="flex flex-wrap gap-4 justify-end lg:justify-start">
            <Link
              href="/products"
              className="bg-primary hover:bg-primary/90 text-background-dark px-10 py-4 rounded-full font-bold text-xl transition-all transform hover:scale-105 shadow-xl shadow-primary/20"
            >
              تسوق الآن
            </Link>
            <Link
              href="/about"
              className="bg-white/10 backdrop-blur-md hover:bg-white/20 text-white border border-white/30 px-10 py-4 rounded-full font-bold text-xl transition-all"
            >
              اكتشف قصتنا
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
