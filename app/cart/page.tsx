import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartPageContent from "@/components/cart/CartPageContent";

export default function CartPage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden">
      <Header />
      <main className="flex-1">
        <CartPageContent />
      </main>
      <Footer />
    </div>
  );
}