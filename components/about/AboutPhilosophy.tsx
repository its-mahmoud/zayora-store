import Image from "next/image";

export default function AboutPhilosophy() {
  return (
    <section className="py-20 px-4 md:px-20 lg:px-40 bg-white dark:bg-background-dark/50">
      <div className="max-w-[1200px] mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1">
          <div className="inline-block px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-bold mb-6">
            فلسفتنا
          </div>
          <h3 className="text-3xl md:text-4xl font-bold mb-6 text-slate-900 dark:text-slate-100">
            الإيمان بقوة الطبيعة
          </h3>
          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
            نؤمن في زايورا بأن كل ما تحتاجه بشرتك موجود بالفعل في باطن الأرض. فلسفتنا لا تقوم فقط
            على تصنيع مستحضرات التجميل، بل على استخلاص طاقة الأرض النقية وتقديمها لكِ في أنقى صورها.
          </p>
          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            من أملاح البحر الميت الغنية بالمعادن، إلى زيت الزيتون العضوي المعصور على البارد، نختار
            مكوناتنا بعناية فائقة لنضمن لكِ تجربة استثنائية تعيد لبشرتك حيويتها الطبيعية.
          </p>
        </div>

        <div className="order-1 md:order-2 grid grid-cols-2 gap-4">
          <div className="space-y-4 pt-8">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBsE44NgAY4jG78wZrHt5AdZVS7AxMsp5hF2MPEBAlwahPPRsp85b_Z5LCmTFopCe8HjoaBd6ZCO1zxWkmqUpE1cOx3_FeBa2CbwBK2-K83sFF9p8k6SHwJ8ZYUmIcbhQ1EkJaJ3u2l2emuKVVI6FOOZTG5IlZYqo5uSksquNx_W72qs0FM_Od_SXQ4QNEwoT-fzk0H9x9J4qwnAv_DD9hKFBB1bGo8nZ6Ri7EI6bxQrSUYeXVtWU9ZTzDCICXU8vMFtU-gR9t4Pis"
              alt="Macro photo of pure white sea salt crystals"
              width={300}
              height={400}
              className="rounded-2xl shadow-xl w-full aspect-[3/4] object-cover"
            />
            <div className="bg-primary h-24 rounded-2xl flex items-center justify-center text-white">
              <span className="material-symbols-outlined text-4xl">water_drop</span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-background-dark dark:bg-primary/20 h-24 rounded-2xl flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-4xl">spa</span>
            </div>
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOs229LNOgyXJDVCxUm-Q4qkKpGLCWCDrXnm-CCrfbqetjnsSOsibh19bATSChsQMTv4Vc3gsBQU9NpwDm21SA2YkJzkjCu2QFqKaa4XThGkOfzGUA8t-GtOFz-fNx9PbI7dM6Jz0FJTX9hs1q01YfuLBvHY-L5bFpTNzUWivbeG63VXIi-uY2FrbktMhPhpO_J5FobC2Eo26dL1293fHuCpkIabH_jayEZCeg7btuoYkyk2297eUNjo41WEn7Rt0TdILxDDK6c7w"
              alt="Fresh olive branch with green olives and leaves"
              width={300}
              height={400}
              className="rounded-2xl shadow-xl w-full aspect-[3/4] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}