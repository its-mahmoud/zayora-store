const timelineItems = [
  {
    year: "2018",
    title: "البداية",
    description:
      "بدأت الرحلة من مختبر صغير في قلب الطبيعة، حيث كانت التجارب الأولى لاستخلاص الفوائد من الزيوت النباتية المحلية.",
  },
  {
    year: "2020",
    title: "التوسع",
    description:
      "أطلقنا مجموعتنا الأولى 'تراث الأرض'، والتي لاقت استحساناً واسعاً لنقاء مكوناتها وفعاليتها الملحوظة.",
  },
  {
    year: "2024",
    title: "اليوم",
    description:
      "أصبحت زايورا علامة تجارية رائدة في العناية الطبيعية، ملتزمة بأعلى معايير الجودة والاستدامة البيئية.",
  },
];

export default function AboutTimeline() {
  return (
    <section className="py-20 px-4 md:px-20 lg:px-40 bg-background-light dark:bg-background-dark">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-16">
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
            رحلة زايورا
          </h3>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="relative border-r-2 border-primary/20 pr-8 mr-4 md:mr-0 md:border-r-0">
          <div className="grid md:grid-cols-3 gap-12">
            {timelineItems.map((item, index) => (
              <div key={index} className="relative">
                <div className="hidden md:block absolute -top-4 right-0 left-0 h-0.5 bg-primary/20 z-0"></div>
                <div className="w-8 h-8 bg-primary rounded-full mb-6 relative z-10 flex items-center justify-center text-white text-xs font-bold">
                  {item.year}
                </div>
                <h4 className="text-xl font-bold mb-3">{item.title}</h4>
                <p className="text-slate-600 dark:text-slate-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}