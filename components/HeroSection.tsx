"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.play().catch(() => {});
    }
  }, []);

  return (
    <section className="relative h-[85vh] flex items-center overflow-hidden">
      
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          webkit-playsinline="true"
          preload="auto"
          poster="/hero-poster.jpg"
          className="w-full h-full object-cover pointer-events-none"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-l from-black/60 via-black/30 to-transparent pointer-events-none"></div>
      </div>
      {/* Content */}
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
