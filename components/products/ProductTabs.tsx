"use client";

import { useState } from "react";

export default function ProductTabs() {
  const [activeTab, setActiveTab] = useState<"usage" | "ingredients" | "reviews">("usage");

  const usageSteps = [
    {
      step: 1,
      title: "ترطيب البشرة",
      description: "ابدئي بشطف بشرتك بالماء الدافئ لفتح المسام وتليين الجلد.",
    },
    {
      step: 2,
      title: "التدليك الدائري",
      description:
        "ضعي كمية مناسبة ودلكي بحركات دائرية لطيفة لمدة 5 دقائق مع التركيز على المناطق الجافة.",
    },
    {
      step: 3,
      title: "الشطف النهائي",
      description:
        "اشطفي بالماء الفاتر وجففي برفق. استمتعي بنعومة فائقة ورائحة ملكية تدوم.",
    },
  ];

  return (
    <div className="mt-20 border-t border-brand-olive/10 pt-12">
      <div className="flex flex-wrap gap-8 border-b border-slate-200 mb-8">
        <button
          onClick={() => setActiveTab("usage")}
          className={`pb-4 text-lg font-bold transition-colors ${
            activeTab === "usage"
              ? "text-brand-olive border-b-2 border-brand-olive"
              : "text-slate-500 hover:text-brand-olive"
          }`}
        >
          كيفية الاستخدام
        </button>
        <button
          onClick={() => setActiveTab("ingredients")}
          className={`pb-4 text-lg font-medium transition-colors ${
            activeTab === "ingredients"
              ? "text-brand-olive border-b-2 border-brand-olive"
              : "text-slate-500 hover:text-brand-olive"
          }`}
        >
          المكونات
        </button>
        <button
          onClick={() => setActiveTab("reviews")}
          className={`pb-4 text-lg font-medium transition-colors ${
            activeTab === "reviews"
              ? "text-brand-olive border-b-2 border-brand-olive"
              : "text-slate-500 hover:text-brand-olive"
          }`}
        >
          التقييمات
        </button>
      </div>

      {activeTab === "usage" && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {usageSteps.map((step) => (
            <div key={step.step} className="space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-gold/10 text-brand-gold font-bold">
                {step.step}
              </div>
              <h4 className="font-bold text-brand-olive">{step.title}</h4>
              <p className="text-slate-600">{step.description}</p>
            </div>
          ))}
        </div>
      )}

      {activeTab === "ingredients" && (
        <div className="prose max-w-none">
          <p className="text-slate-600 text-lg leading-relaxed">
            ماء، قهوة عربية مطحونة، زبدة شيا، زيت جوز الهند، خلاصة العود، جلسرين نباتي، فيتامين E،
            زيوت عطرية طبيعية، مستخلص بذور الجريب فروت، حمض اللاكتيك.
          </p>
          <p className="text-slate-500 mt-4">
            *جميع المكونات طبيعية 100% ومعتمدة عضوية.
          </p>
        </div>
      )}

      {activeTab === "reviews" && (
        <div className="space-y-6">
          <p className="text-slate-600">لا توجد تقييمات بعد. كن أول من يقيم هذا المنتج!</p>
        </div>
      )}
    </div>
  );
}