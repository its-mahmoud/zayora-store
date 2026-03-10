import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BrandValues from "@/components/BrandValues";
import FeaturedProducts from "@/components/FeaturedProducts";
import Newsletter from "@/components/Newsletter";
import HeroSection from "@/components/HeroSection";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <BrandValues />
        <FeaturedProducts />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}