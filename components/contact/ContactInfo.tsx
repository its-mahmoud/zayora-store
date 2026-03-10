const contactInfo = [
  {
    icon: "location_on",
    title: "العنوان",
    content: "جامعة النجاح الوطنية, نابلس, فلسطين",  },
  {
    icon: "call",
    title: "اتصل بنا",
    content: "+970-568645454",
    dir: "ltr",
  },
  {
    icon: "mail",
    title: "البريد الإلكتروني",
    content: "hello@zayora.com",
  },
];

export default function ContactInfo() {
  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold text-olive-deep dark:text-slate-100">معلومات التواصل</h2>
      
      {contactInfo.map((item, index) => (
        <div key={index} className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-primary">{item.icon}</span>
          </div>
          <div>
            <h3 className="font-bold text-lg text-olive-deep dark:text-slate-100">{item.title}</h3>
            <p className="text-slate-600 dark:text-slate-400" dir={item.dir || "rtl"}>
              {item.content}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}