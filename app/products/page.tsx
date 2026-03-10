import ProductsHeader from "@/components/products/ProductsHeader";
import ProductsHero from "@/components/products/ProductsHero";
import ProductsSidebar from "@/components/products/ProductsSidebar";
import ProductGrid from "@/components/products/ProductGrid";
import Header from "@/components/Header"
import Footer from "@/components/Footer"
export default function ProductsPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
        <Header/>
      <main className="flex-1 max-w-[1280px] mx-auto w-full px-4 md:px-10 lg:px-40 py-8">
        <ProductsHero />
        <div className="flex flex-col lg:flex-row gap-8">
          <ProductsSidebar />
          <ProductGrid />
        </div>
      </main>
      <Footer/>
    </div>
  );
}