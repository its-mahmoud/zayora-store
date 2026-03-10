import { notFound } from "next/navigation";
import ProductBreadcrumb from "@/components/products/ProductBreadcrumb";
import ProductImages from "@/components/products/ProductImages";
import ProductInfo from "@/components/products/ProductInfo";
import ProductTabs from "@/components/products/ProductTabs";
import ProductReviews from "@/components/products/ProductReviews";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

import { getProductById } from "@/data/products";

interface ProductPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  // انتظر params لأنها Promise
  const { id } = await params;
  const productId = parseInt(id);
  const product = getProductById(productId);

  // إذا لم يوجد المنتج، ارجع صفحة 404
  if (!product) {
    notFound();
  }

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden">
      <Header />
      <main className="mx-auto max-w-7xl px-6 py-8 lg:px-20">
        <ProductBreadcrumb />
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          <ProductImages
            mainImage={product.image}
            thumbnails={product.images || [product.image]}
            productName={product.title}
          />
          <ProductInfo
            title={product.title}
            price={product.price}
            description={product.longDescription || product.description}
            rating={product.rating || 4.5}
            reviewCount={product.reviewCount || 0}
            isBestSeller={product.isBestSeller}
          />
        </div>
        <ProductTabs />
        <ProductReviews />
      </main>
      <Footer />
    </div>
  );
}

// إنشاء مسارات ثابتة للمنتجات (للبناء الثابت)
export async function generateStaticParams() {
  const { products } = await import("@/data/products");
  
  return products.map((product) => ({
    id: product.id.toString(),
  }));
}