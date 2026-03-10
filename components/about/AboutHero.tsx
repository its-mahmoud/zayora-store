import Image from "next/image";

export default function AboutHero() {
  return (
    <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/20 z-10"></div>
        <Image
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsWhdUms6jTVwnTdFyxnSYGek09lOG0ET6q_EhWu8IkSeGtAaDnCwsSSaVIpPcNH7_8l8yGF60nWlCDVN0izqWfYrlr2wdoeQR7_NkFU-jvW9xpBD0cyW1W4dui7eipo2ybymvJMNuUwbHBHH3Q33mPX-PEW58xfggPP4rF7-X0Tk5M-Eue2V9jnaV3T8tb3QxLzumhFruGsyKYljjVi2TDqabW8aqZ2rNzqAxUBH3ReXXLeqiF1T1008B4u66kYf6gildyCYqExg"
          alt="Deep green olive grove in morning mist"
          fill
          className="object-cover"
          priority
        />
      </div>
      <div className="relative z-20 text-center px-4">
        <h2 className="text-5xl md:text-7xl font-black text-white mb-4 drop-shadow-lg">
          قصتنا
        </h2>
        <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto font-light">
          حيث تلتقي عراقة الأرض بأسرار الجمال الطبيعي
        </p>
      </div>
    </section>
  );
}