import Image from "next/image";

export default function ProductsHero() {
  return (
    <section className="mb-10">
      <div className="relative h-[240px] w-full rounded-xl overflow-hidden group">
        <div className="absolute inset-0 bg-gradient-to-l from-olive-dark/80 via-olive-dark/40 to-transparent z-10"></div>
        <Image
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsayy4V-85DPnYERyTUggM8LIG1UdWfR-TMqoQVAXbgst3UifFZL8vAc_-5hqAX7PXTfAW74SCs74ij58IHApXfoTpjBLtfXxEQCxSPRcCKsASt2F9FYZ18vgUr_ZjazkyOGGQSiEdPcnwd_jrEa_IosnFrjqbwbGZNhUgH32NNvzpf-Ew5Db7FgLc0uaKtiIDwK_KJlvtoi2zuwTjxQliYM3muGqhNLHxYEbPxivFD0TXfRH7foxPrk-4QVq3oVFCV94ngT7nOcY"
          alt="Luxury organic skincare products on a wooden surface"
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="relative z-20 h-full flex flex-col justify-center px-8 md:px-12 text-white">
          <h2 className="text-4xl font-bold mb-2">منتجاتنا المختارة</h2>
          <p className="text-white/80 max-w-md">
            اكتشفي سر الطبيعة مع مجموعتنا الحصرية من الزيوت والمقشرات العضوية
          </p>
        </div>
      </div>
    </section>
  );
}