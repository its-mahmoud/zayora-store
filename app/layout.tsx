import { Beiruti, Manrope } from "next/font/google";
import { CartProvider } from "@/context/CartContext";
import "./globals.css";

const beiruti = Beiruti({ 
  subsets: ["arabic"],
  variable: "--font-beiruti",
  weight: ["200","300","400","500","600","700","800","900"],
  display: "swap",
});
const manrope = Manrope({ 
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["200","300","400","500","600","700","800"],
  display: "swap",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link 
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body className={`${beiruti.variable} ${manrope.variable} font-display bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 antialiased`}>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}