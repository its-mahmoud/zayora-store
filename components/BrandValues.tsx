export default function BrandValues() {
  const values = [
    {
      icon: "eco",
      title: "طبيعي 100%",
      description: "مكونات نقية مستخلصة مباشرة من قلب الطبيعة دون إضافات كيميائية ضارة."
    },
    {
      icon: "favorite",
      title: "صنع بحب",
      description: "كل منتج يتم تحضيره بعناية فائقة واهتمام بالتفاصيل لضمان أفضل تجربة لكِ."
    },
    {
      icon: "verified",
      title: "جودة عالية",
      description: "نلتزم بأعلى المعايير العالمية في اختيار المكونات وعمليات التصنيع الفاخرة."
    }
  ];

  return (
    <section className="py-16 bg-olive-50 dark:bg-olive-900/20 border-y border-olive-100 dark:border-olive-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {values.map((value, index) => (
            <div key={index} className="flex flex-col items-center gap-4 group">
              <div className="w-16 h-16 rounded-2xl bg-white dark:bg-olive-900 flex items-center justify-center text-primary shadow-sm group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <span className="material-symbols-outlined text-4xl">{value.icon}</span>
              </div>
              <h3 className="text-2xl font-bold">{value.title}</h3>
              <p className="text-olive-600 dark:text-olive-400">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}