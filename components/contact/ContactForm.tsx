"use client";

import { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // هنا منطق إرسال النموذج
    console.log("Form submitted:", formData);
    // يمكن إضافة رسالة نجاح أو تنبيه
    alert("تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.");
    setFormData({ fullName: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="bg-white dark:bg-background-dark p-8 lg:p-12 rounded-3xl shadow-sm border border-primary/5">
      <h2 className="text-2xl font-bold text-olive-deep dark:text-slate-100 mb-8 flex items-center gap-3">
        <span className="material-symbols-outlined text-primary">mail</span>
        أرسل لنا رسالة
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="fullName" className="text-sm font-semibold text-olive-deep dark:text-slate-300">
              الاسم الكامل
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-xl border border-primary/20 bg-background-light dark:bg-olive-deep/10 focus:ring-primary focus:border-primary outline-none transition-all"
              placeholder="مثال: سارة أحمد"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-sm font-semibold text-olive-deep dark:text-slate-300">
              البريد الإلكتروني
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 rounded-xl border border-primary/20 bg-background-light dark:bg-olive-deep/10 focus:ring-primary focus:border-primary outline-none transition-all"
              placeholder="example@email.com"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="subject" className="text-sm font-semibold text-olive-deep dark:text-slate-300">
            الموضوع
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl border border-primary/20 bg-background-light dark:bg-olive-deep/10 focus:ring-primary focus:border-primary outline-none transition-all"
            placeholder="كيف يمكننا مساعدتك؟"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="message" className="text-sm font-semibold text-olive-deep dark:text-slate-300">
            الرسالة
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={5}
            className="w-full px-4 py-3 rounded-xl border border-primary/20 bg-background-light dark:bg-olive-deep/10 focus:ring-primary focus:border-primary outline-none transition-all resize-none"
            placeholder="اكتب استفسارك هنا..."
          />
        </div>

        <button
          type="submit"
          className="w-full bg-olive-deep hover:bg-primary text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-primary/20"
        >
          إرسال الرسالة
        </button>
      </form>
    </div>
  );
}