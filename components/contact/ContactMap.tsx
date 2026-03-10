export default function ContactMap() {
  return (
    <div className="relative w-full h-64 rounded-3xl overflow-hidden shadow-sm border border-primary/10">
      <div className="absolute inset-0 bg-slate-200 dark:bg-olive-deep/40 flex items-center justify-center">
        <div className="text-center">
          <span className="material-symbols-outlined text-4xl text-primary mb-2">map</span>
          <p className="text-olive-deep dark:text-slate-200 font-medium">خريطة الموقع التفاعلية</p>
        </div>
      </div>
      <div className="absolute bottom-4 left-4 right-4 bg-white/90 dark:bg-background-dark/90 backdrop-blur-sm p-3 rounded-xl text-xs text-slate-500">
        تظهر هنا خريطة تفصيلية لمتجرنا الرئيسي في نابلس
      </div>
    </div>
  );
}