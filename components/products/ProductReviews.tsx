interface Review {
  id: number;
  author: string;
  initial: string;
  date: string;
  rating: number;
  comment: string;
  bgColor: string;
}

export default function ProductReviews() {
  const reviews: Review[] = [
    {
      id: 1,
      author: "سارة الأحمد",
      initial: "س",
      date: "منذ يومين",
      rating: 5,
      comment:
        '"أفضل مقشر جربته على الإطلاق! الرائحة مذهلة وتبقى في الجسم لفترة طويلة، والنعومة لا توصف من أول استخدام."',
      bgColor: "bg-brand-gold/20",
    },
    {
      id: 2,
      author: "نورة محمد",
      initial: "ن",
      date: "منذ أسبوع",
      rating: 5,
      comment:
        '"فعلاً منتج فاخر، التغليف رائع وسرعة التوصيل أبهرتني. شكراً زايورا على هذا الاهتمام بالتفاصيل."',
      bgColor: "bg-brand-olive/20",
    },
  ];

  return (
    <div className="mt-20 rounded-3xl bg-brand-olive/5 p-8 lg:p-12">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="text-center lg:text-right">
          <h3 className="text-3xl font-bold text-brand-olive mb-2">ماذا يقول عملاؤنا</h3>
          <p className="text-slate-600">نحن نفخر بتقديم الأفضل لبشرتكم دائماً.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-center">
            <div className="text-4xl font-black text-brand-olive">4.9</div>
            <div className="flex text-brand-gold">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="material-symbols-outlined">
                  star
                </span>
              ))}
            </div>
          </div>
          <div className="h-12 w-px bg-brand-olive/20"></div>
          <button className="rounded-full bg-white px-8 py-3 font-bold text-brand-olive shadow-sm border border-brand-olive/10 hover:shadow-md transition-shadow">
            كتابة مراجعة
          </button>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        {reviews.map((review) => (
          <div key={review.id} className="bg-white p-6 rounded-2xl shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-3">
                <div
                  className={`h-10 w-10 rounded-full ${review.bgColor} flex items-center justify-center text-brand-gold font-bold`}
                >
                  {review.initial}
                </div>
                <div>
                  <h5 className="font-bold text-slate-900">{review.author}</h5>
                  <p className="text-xs text-slate-500">{review.date}</p>
                </div>
              </div>
              <div className="flex text-brand-gold scale-75">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="material-symbols-outlined">
                    star
                  </span>
                ))}
              </div>
            </div>
            <p className="text-slate-600 italic">{review.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
}