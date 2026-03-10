import Image from "next/image";
import Link from "next/link";

const products = [
  {
    id: 1,
    name: "مقشر منشط",
    price: 150,
    oldPrice: 190,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBsQiMZVq-FV8TEEx8WBQOsIMvea9PZlxIJkqEs6yFZ9kbWVm3UdgF6pu-cRg7tpvSMgAI2sV9ghnniZWL48asG4k3n2824PQpvhcbUDeIPw11bg7ztSuOnvCXrDpv3ISixqOfx6X5ynZY-2Pytl_EqN6-hQ8f-HNYVt9XRiEh9ARw45iiQDmKQHTTXbq4eA_f8umPvguyXpn7PqQumwtR68TN1UmVFINzOb3CPEq8Yt2j3WWl4x7WnDU57xvcovcrDbSIGSuJS2t0",
    alt: "Exfoliating scrub jar with natural grains"
  },
  {
    id: 2,
    name: "مقشر مجدد للجسم",
    price: 180,
    oldPrice: null,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA6GdF_692GFeOTd-QuE6nWhH2Q3pGDAu7Nj4sjNBTdEuH4hrW3-hVGJZ4zKfFNmpvEa927seYDmRc71zhK_m4C2z0SDXPXRBGjHNeaHgrAQQwyfRKIApx5k7V3sV5irRhriqKrXA95ZWEJC9plh2Da_468T4Ks7-UH719Yi58xssVpHL612Q_jpDraIrrRmTrxFGblnBL5s5-d4k8WbTIYIYRDoqj9cxile2LvymkCok-9o000xKfw3knSeLj6N8nMUZ_-Sbh752A",
    alt: "Body scrub container with olive oil and sea salt"
  },
  {
    id: 3,
    name: "زيت الجسم الفاخر",
    price: 220,
    oldPrice: null,
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDD2SLfUUnfIeF5Qg36t4YfQnczssrlYZt28BxJm7MfEgJKwQS5KL6JiRnNv543A9lZYACpqUJPDeTn00vAY8Cs0j7i1YhXTf5wv3orRmMUujLw4ELfBEb_6Wt5XDj7TNN4HWoOpMwQcIdS-qRJaLOeKQiNLASWW6c-lsO76uOs1UdAj63HiwCvOcG5xBUeai2IIKBGQVUiA5rxHGgNln1OTEUpsdxNsFbKljhwsb0-ZCASuVA5fN-ytAuAjSHh12oSWPAH0SlP5To",
    alt: "Natural skin oil bottle with pipette"
  }
];

export default function FeaturedProducts() {
  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-4xl font-black text-olive-900 dark:text-olive-50 mb-4">
              منتجاتنا المختارة
            </h2>
            <div className="h-1.5 w-24 bg-primary rounded-full"></div>
          </div>
          <Link
            href="/products"
            className="text-primary font-bold hover:underline flex items-center gap-2"
          >
            عرض الكل
            <span className="material-symbols-outlined transform rotate-180">
              arrow_forward
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product) => (
            <div key={product.id} className="group">
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-olive-100 mb-6 shadow-sm group-hover:shadow-xl transition-all duration-500">
                <Image
                  src={product.image}
                  alt={product.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <button className="w-full bg-white text-olive-900 py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg">
                    <span className="material-symbols-outlined">add_shopping_cart</span>
                    أضف إلى السلة
                  </button>
                </div>
                <button className="absolute top-4 left-4 w-10 h-10 bg-white/80 backdrop-blur rounded-full flex items-center justify-center text-olive-900 hover:text-red-500 transition-colors">
                  <span className="material-symbols-outlined text-lg">favorite</span>
                </button>
              </div>
              
              <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                {product.name}
              </h3>
              
              <div className="flex items-center gap-3">
                <span className="text-xl font-black text-primary">{product.price} ريال</span>
                {product.oldPrice && (
                  <span className="text-sm text-olive-400 line-through">{product.oldPrice} ريال</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}