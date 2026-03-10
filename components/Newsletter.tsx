export default function Newsletter() {
  return (
    <section className="py-20 bg-background-dark text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      
      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <h2 className="text-4xl font-black mb-6">انضمي إلى عالم زايورا</h2>
        <p className="text-lg text-olive-200 mb-10 max-w-2xl mx-auto">
          اشتركي في نشرتنا البريدية لتصلكِ آخر نصائح العناية بالبشرة الطبيعية وعروضنا الحصرية.
        </p>
        
        <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
          <input
            type="email"
            placeholder="بريدك الإلكتروني"
            className="flex-1 bg-white/10 border-white/20 rounded-xl px-6 py-4 text-white placeholder:text-olive-300 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
            required
          />
          <button
            type="submit"
            className="bg-primary text-background-dark font-black px-8 py-4 rounded-xl hover:bg-primary/90 transition-all"
          >
            اشتركِ الآن
          </button>
        </form>
      </div>
    </section>
  );
}