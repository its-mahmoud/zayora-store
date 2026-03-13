import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";

export default function FeaturedProducts() {
  const featuredProducts = products.slice(0, 3);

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
          {featuredProducts.map((product) => (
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
                {product.title}
              </h3>

              <div className="flex items-center gap-3">
                <span className="text-xl font-black text-primary">
                  {product.price} شيكل
                </span>

                {product.oldPrice && (
                  <span className="text-sm text-olive-400 line-through">
                    {product.oldPrice} شيكل
                  </span>
                )}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}