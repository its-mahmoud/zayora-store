/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
    theme: {
    extend: {
      // أضف هذه الألوان فقط داخل extend
      colors: {
        "primary": "#73d411",
        "background-light": "#f7f8f6",
        "background-dark": "#192210",
         "brand-olive": "#4B5320",
  "brand-cream": "#FDFBF7",
  "brand-gold": "#C5A059",
   "olive-deep": "#2d3a1f",     // أضف هذا
  "earthy-cream": "#fdfcf7", 
        "olive": {
          "50": "#f4f7f0",
          "100": "#e6eedd",
          "200": "#cfe0bc",
          "300": "#abc98b",
          "400": "#87ae5f",
          "500": "#6a8f46",
          "600": "#527136",
          "700": "#40572c",
          "800": "#354727",
          "900": "#2f3e24",
        }
      },
      // أضف هذه الخطوط
      fontFamily: {
        "display": ["Beiruti", "Manrope", "sans-serif"]
      },
      // أضف هذه البوردر راديوس
      borderRadius: {
        "DEFAULT": "0.25rem", 
        "lg": "0.5rem", 
        "xl": "0.75rem", 
        "full": "9999px"
      }
    },
  },
  plugins: [],
};
