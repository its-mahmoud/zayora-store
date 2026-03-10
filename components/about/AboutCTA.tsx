import Link from "next/link";

export default function AboutCTA() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-[1000px] mx-auto bg-primary rounded-[2rem] p-8 md:p-16 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full -ml-24 -mb-24"></div>
        
        <div className="relative z-10">
          <h3 className="text-3xl md:text-5xl font-bold text-background-dark mb-6">
            ابدئي رحلة جمالك الطبيعي اليوم
          </h3>
          <p className="text-xl text-background-dark/80 mb-10 max-w-xl mx-auto">
            اكتشفي تشكيلتنا المختارة من أفضل ما تجود به الطبيعة لبشرتك.
          </p>
          <Link
            href="/products"
            className="inline-block bg-background-dark text-white px-10 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-transform"
          >
            تسوقي الآن
          </Link>
        </div>
      </div>
    </section>
  );
}