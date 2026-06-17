import React from 'react';
import { ShieldCheck, Heart, Users, Star, Award, ChevronRight } from 'lucide-react';

interface HeroProps {
  onBookNow: () => void;
  onExploreServices: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookNow, onExploreServices }) => {
  return (
    <section id="hero" className="relative bg-gradient-to-b from-teal-50/70 via-white to-white py-12 md:py-20 lg:py-24 overflow-hidden">
      {/* Abstract Background Accents */}
      <div className="absolute top-[10%] left-[-10%] w-[40%] h-[40%] bg-teal-200/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[50%] h-[50%] bg-cyan-200/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-100/60 text-teal-800 text-xs font-semibold uppercase tracking-wider animate-pulse">
              <Star className="w-4 h-4 fill-teal-600 text-teal-600" />
              <span>Оштогу эң заманбап жеке клиника</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-800 tracking-tight leading-tight">
              Сиздин ишенимдүү жана <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                оорусуз жылмаюуңуз
              </span>
            </h1>

            <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium">
              «Dent House» — бул прогрессивдүү технологиялар жана квалификациялуу дарыгерлердин колу. 
              Биз ар бир пациентке жогорку деңгээлдеги камкордукту жана жайлуулукту убада кылабыз! 
              Тиш дарылоо эми коркунучтуу эмес.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={onBookNow}
                id="hero-book-cta"
                className="px-8 py-4 rounded-2xl text-base font-bold bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white shadow-xl shadow-teal-500/20 hover:shadow-teal-500/40 transform hover:-translate-y-0.5 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Онлайн жазылуу</span>
                <ChevronRight className="w-5 h-5" />
              </button>
              <button
                onClick={onExploreServices}
                id="hero-services-cta"
                className="px-8 py-4 rounded-2xl text-base font-bold bg-white text-slate-700 border border-slate-200 hover:border-teal-500 hover:text-teal-600 shadow-sm hover:shadow-md transition-all active:scale-95 cursor-pointer"
              >
                Кызматтар жана баалар
              </button>
            </div>

            {/* Micro value badges */}
            <div className="pt-4 grid grid-cols-3 gap-3 max-w-md mx-auto lg:mx-0">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium justify-center lg:justify-start">
                <ShieldCheck className="w-4 h-4 text-teal-600 flex-shrink-0" />
                <span>Кепилдик 100%</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium justify-center lg:justify-start">
                <Heart className="w-4 h-4 text-rose-500 flex-shrink-0" />
                <span>Оорутулбайт</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium justify-center lg:justify-start">
                <Award className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Сыналган адистер</span>
              </div>
            </div>
          </div>

          {/* Visual Showcase (Using Generated Lobby Image & Quick Info Badge) */}
          <div className="lg:col-span-5 relative w-full flex justify-center">
            <div className="relative w-full max-w-md lg:max-w-none group">
              <div className="absolute inset-0 bg-gradient-to-tr from-teal-500 to-cyan-500 rounded-3xl rotate-3 scale-[1.02] opacity-20 blur-xl group-hover:rotate-1 transition-transform duration-500" />
              <div className="relative rounded-3xl overflow-hidden border-4 border-white shadow-2xl skew-y-0 hover:skew-y-1 transition-all duration-500 bg-slate-100">
                <img
                  src="/src/assets/images/dent_house_hero_1781231651522.jpg"
                  alt="Дент Хоус Клиникасы"
                  className="w-full h-[320px] sm:h-[400px] object-cover"
                  referrerPolicy="no-referrer"
                />
                
                {/* Embedded Stats Frame */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-teal-50 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-teal-50 text-teal-600 font-bold block">
                      <Star className="w-5 h-5 fill-current" />
                    </div>
                    <div>
                      <div className="text-sm font-extrabold text-slate-800">2ГИС Ош</div>
                      <div className="text-xs text-slate-500 font-semibold flex items-center gap-1">
                        <span>Канааттануу рейтинги:</span>
                        <span className="text-teal-600 font-bold">4.9 / 5</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-block px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase tracking-wider">
                      Ачык клиника
                    </span>
                  </div>
                </div>
              </div>

              {/* Dynamic counter accent card */}
              <div className="absolute -top-6 -right-4 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 font-bold flex items-center gap-3 animate-bounce shadow-teal-500/10" style={{ animationDuration: '4s' }}>
                <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center text-rose-500">
                  <Heart className="w-5 h-5 fill-rose-500" />
                </div>
                <div>
                  <div className="text-lg text-slate-800 font-black">15,000 +</div>
                  <p className="text-[10px] text-slate-400 font-medium">Кайрылган бейтаптар</p>
                </div>
              </div>

              {/* Doctors active mini banner */}
              <div className="absolute -left-6 -bottom-6 bg-white py-3 px-4 rounded-2xl shadow-lg border border-slate-100 hidden sm:flex items-center gap-2">
                <div className="flex -space-x-2">
                  <img src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=60&h=60&fit=crop" className="w-8 h-8 rounded-full border-2 border-white object-cover" alt="Доктор" />
                  <img src="https://images.unsplash.com/photo-1594824813573-246434de83fb?q=80&w=60&h=60&fit=crop" className="w-8 h-8 rounded-full border-2 border-white object-cover" alt="Доктор" />
                  <img src="https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=60&h=60&fit=crop" className="w-8 h-8 rounded-full border-2 border-white object-cover" alt="Доктор" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-800">Биздин курам</div>
                  <div className="text-[10px] text-teal-600 font-semibold">Жогорку категориядагылар</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
