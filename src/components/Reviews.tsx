import React, { useState } from 'react';
import { INITIAL_PATIENT_REVIEWS } from '../data';
import { PatientReview } from '../types';
import { Star, MessageSquareCode, Plus, UserCheck, Calendar, Sparkles, Smile, HelpCircle } from 'lucide-react';

export const Reviews: React.FC = () => {
  const [reviews, setReviews] = useState<PatientReview[]>(INITIAL_PATIENT_REVIEWS);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  
  // Submit new review form state
  const [isOpenForm, setIsOpenForm] = useState(false);
  const [authorName, setAuthorName] = useState('');
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState('');
  const [serviceCategory, setServiceCategory] = useState('терапия');

  const categories = [
    { id: 'all', label: 'Баары тең' },
    { id: 'терапия', label: 'Терапия' },
    { id: 'ортодонтия', label: 'Ортодонтия (Брекет)' },
    { id: 'ортопедия', label: 'Ортопедия (Винир)' },
    { id: 'балдар', label: 'Балдар стоматологиясы' }
  ];

  const handleCreateReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !comment.trim()) {
      alert('Сураныч, бардык талааларды толтуруңуз!');
      return;
    }

    const newReview: PatientReview = {
      id: `rev-${Date.now()}`,
      authorName: authorName.trim(),
      rating: rating,
      comment: comment.trim(),
      date: new Date().toISOString().split('T')[0],
      serviceCategory: serviceCategory
    };

    setReviews([newReview, ...reviews]);
    setAuthorName('');
    setComment('');
    setRating(5);
    setIsOpenForm(false);
  };

  const filteredReviews = activeCategory === 'all'
    ? reviews
    : reviews.filter(rev => rev.serviceCategory === activeCategory);

  return (
    <section id="reviews" className="py-16 bg-slate-50/50 border-t border-slate-100 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-100 text-teal-800 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
              <MessageSquareCode className="w-3.5 h-3.5 text-teal-600" />
              <span>Миңдеген Ыраазычылыктар</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 tracking-tight">
              Биздин ишенимдүү коноктордун пикирлери
            </h2>
            <p className="text-slate-500 text-sm font-medium mt-1">
              Биз ар бир пациенттин сунушун жана сын-пикирин угабыз. Пикирлер 2ГИС жана инстаграмдан алынган.
            </p>
          </div>

          <button
            onClick={() => setIsOpenForm(!isOpenForm)}
            className="self-start md:self-auto px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-teal-600/10 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Пикир жазуу</span>
          </button>
        </div>

        {/* Create Review Form Modal/Drawer simulator */}
        {isOpenForm && (
          <div className="mb-8 bg-white rounded-3xl p-6 border-2 border-teal-500/20 shadow-xl max-w-2xl mx-auto animate-fade-in relative">
            <div className="absolute top-4 right-4 text-xs font-bold bg-teal-50 text-teal-700 rounded-full py-0.5 px-2">
              Жаңы форма
            </div>

            <h3 className="text-lg font-extrabold text-slate-850 mb-4 flex items-center gap-2">
              <Smile className="w-5 h-5 text-teal-600" />
              Пикириңизди биз менен бөлүшүңүз
            </h3>

            <form onSubmit={handleCreateReview} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase block" htmlFor="author-name-input">Атыңыз:</label>
                  <input
                    id="author-name-input"
                    type="text"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="Маселен: Гулнур Беккулова"
                    className="w-full h-10 px-3 rounded-xl border border-slate-205/60 focus:ring-1 focus:ring-teal-500 outline-none text-xs font-semibold"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase block" htmlFor="category-select">Кайсы кызмат боюнча:</label>
                  <select
                    id="category-select"
                    value={serviceCategory}
                    onChange={(e) => setServiceCategory(e.target.value)}
                    className="w-full h-10 px-3 bg-slate-50 rounded-xl border border-slate-205/60 text-xs font-bold"
                  >
                    <option value="терапия">Терапия</option>
                    <option value="ортодонтия">Ортодонтия (Брекет)</option>
                    <option value="ортопедия">Ортопедия (Винир)</option>
                    <option value="балдар">Балдар стоматологиясы</option>
                  </select>
                </div>
              </div>

              {/* Rating Star selection */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase block">Баа берүүңүз (Жылдызча):</label>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setRating(num)}
                      className="p-1 focus:outline-none transition-transform active:scale-110"
                    >
                      <Star className={`w-6 h-6 ${num <= rating ? 'text-amber-400 fill-amber-400' : 'text-slate-200'}`} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Comment text */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase block" htmlFor="review-desc">Сиздин чын жүрөктөн чыккан пикириңиз:</label>
                <textarea
                  id="review-desc"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Бул жерге кызматтын сапаты, тазалык же сизге жаккан дарыгер жөнүндө жазыңыз..."
                  className="w-full h-20 p-3 rounded-xl border border-slate-205/60 focus:ring-1 focus:ring-teal-505 outline-none text-xs font-medium"
                  required
                />
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setIsOpenForm(false)}
                  className="px-4 py-2 rounded-lg text-slate-500 hover:bg-slate-100 text-xs font-bold"
                >
                  Жокко чыгаруу
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-teal-600 text-white text-xs font-extrabold hover:bg-teal-700 active:scale-95 transition-all cursor-pointer"
                >
                  Жөнөтүү
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Filter categories tabs */}
        <div className="flex gap-1.5 overflow-x-auto pb-6">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-all border ${
                activeCategory === cat.id
                  ? 'bg-teal-500 text-white border-teal-500 shadow-md shadow-teal-500/10'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Reviews Lists grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredReviews.length > 0 ? (
            filteredReviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-white p-5 rounded-2xl border border-slate-150 flex flex-col justify-between space-y-4 hover:shadow-lg hover:border-slate-300 transition-all"
                id={`patient-review-card-${rev.id}`}
              >
                <div className="space-y-2">
                  {/* Stars and categories */}
                  <div className="flex items-center justify-between">
                    <div className="flex gap-0.5 text-amber-500">
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          className={`w-3.5 h-3.5 ${idx < rev.rating ? 'fill-current text-amber-400' : 'text-slate-100'}`}
                        />
                      ))}
                    </div>
                    {rev.serviceCategory && (
                      <span className="px-2 py-0.5 rounded bg-teal-50 text-teal-700 text-[9px] font-bold uppercase tracking-wider">
                        {rev.serviceCategory}
                      </span>
                    )}
                  </div>

                  <p className="text-slate-600 text-xs leading-relaxed italic font-medium">
                    "{rev.comment}"
                  </p>
                </div>

                {/* Footer and author info */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-100 mt-2 text-[10px] font-bold text-slate-400">
                  <div className="flex items-center gap-1.5 text-slate-700">
                    <UserCheck className="w-3.5 h-3.5 text-teal-600" />
                    <span>{rev.authorName}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{rev.date}</span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-3 bg-white rounded-2xl p-12 text-center text-slate-400 font-bold border border-slate-150">
              Бул кызмат боюнча азырынча пикирлер каттала элек. Жаңы пикир калтырган биринчи пациент болуңуз!
            </div>
          )}
        </div>

      </div>
    </section>
  );
};
