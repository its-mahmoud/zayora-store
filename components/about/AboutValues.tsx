import Image from "next/image";

const values = [
  {
    icon: "nature",
    title: "مكونات طبيعية 100%",
    description:
      "لا نستخدم أي مواد كيميائية ضارة أو روائح اصطناعية. كل ما تجدينه هو هبة من الطبيعة.",
  },
  {
    icon: "front_hand",
    title: "صناعة يدوية بعناية",
    description:
      "نؤمن أن اللمسة الإنسانية تمنح المنتج روحاً، لذا يتم تحضير منتجاتنا بدقة متناهية.",
  },
  {
    icon: "verified",
    title: "معايير جودة عالمية",
    description:
      "نلتزم بأدق الفحوصات المخبرية لنضمن سلامة وفعالية كل قطرة تصل إليكِ.",
  },
];

export default function AboutValues() {
  return (
    <section className="py-20 px-4 md:px-20 lg:px-40 bg-white dark:bg-background-dark/30">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJ6OMSyH7e5smUh0Xb_gFzwo9DigqnS9J0Ez2BrNzFqxEsxkuxTtO8D5ryUx4hD81cfbW918mNsFtQOLykw6mnCj_atnd-wdJkFl6IScsRNT5WRq4x-AMa1iq7AAHPT1NpC0CYuUOVWXFlmrlVuU02RtD1THQebQIEC1Ekm6SEC1sSpFOCY-iGOTnvqiRUYdOdRERBGVJN78qJtebcgSz7Qo1-pG3YiCXlhCE6irgkUYbXdAaPf19kgOISF8OZ8pr2ne9kN-CHCd4"
            alt="Handcrafted skincare bottles on a stone surface with herbs"
            width={600}
            height={600}
            className="rounded-3xl shadow-2xl object-cover aspect-square"
          />

          <div className="space-y-8">
            <h3 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
              قيمنا الجوهرية
            </h3>

            {values.map((value, index) => (
              <div key={index} className="flex gap-4">
                <div className="w-14 h-14 shrink-0 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-3xl">{value.icon}</span>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">{value.title}</h4>
                  <p className="text-slate-600 dark:text-slate-400">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}