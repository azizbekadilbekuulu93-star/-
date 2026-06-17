import React, { useState } from 'react';
import { CLINIC_DENTISTS } from '../data';
import { Star, ShieldAlert, Award, CalendarDays, HeartHandshake, BookOpen, Quote } from 'lucide-react';

interface DentistTeamProps {
  onDentistSelect: (dentistId: string) => void;
}

export const DentistTeam: React.FC<DentistTeamProps> = ({ onDentistSelect }) => {
  const [expandedBioId, setExpandedBioId] = useState<string | null>(null);
  
  const handleSelectDoctor = (doctorName: string, id: string) => {
    onDentistSelect(id);
    const bookingForm = document.getElementById('booking-section');
    if (bookingForm) {
      bookingForm.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="doctors" className="py-16 bg-white shrink-0 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-bold uppercase tracking-wider">
            <HeartHandshake className="w-3.5 h-3.5 text-teal-600" />
            <span>Жогорку Кесипкөй Адистер</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 tracking-tight">
            Биздин кесипкөй тиш доктурлар
          </h2>
          <p className="text-slate-500 text-sm leading-relaxed font-medium">
            Жылдык тажрыйбасы бай, эл аралык семинар жана симпозиумдардын катышуучулары. 
            Сиздин тишиңиз ишенимдүү жана мээримдүү адистердин колунда болот.
          </p>
        </div>

        {/* Dentists cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CLINIC_DENTISTS.map((dentist) => (
            <div
              key={dentist.id}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-150 hover:border-teal-500 hover:shadow-2xl hover:shadow-teal-500/5 transition-all duration-300 flex flex-col justify-between"
              id={`doctor-card-${dentist.id}`}
            >
              {/* Doctor Avatar section */}
              <div className="relative overflow-hidden aspect-square bg-slate-100 shrink-0">
                <img
                  src={dentist.avatarUrl}
                  alt={dentist.fullName}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Years badge overlay */}
                <div className="absolute top-3 left-3 py-1 px-2.5 bg-slate-900/40 backdrop-blur-md text-white rounded-lg text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-teal-400" />
                  <span>Тажрыйба: {dentist.experienceYears} жыл</span>
                </div>
              </div>

              {/* Doctor Info section */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-sm font-extrabold text-slate-800 group-hover:text-teal-600 transition-colors leading-tight">
                    {dentist.fullName}
                  </h3>
                  <div className="text-xs text-teal-700 font-bold leading-normal">{dentist.specialization}</div>
                  
                  {dentist.id === 'd-4' && (
                    <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-rose-50 border border-rose-100 text-[10px] font-black text-rose-700 uppercase tracking-wider">
                      <span>Аялдар гана</span>
                    </div>
                  )}
                  
                  {/* Reviews rating */}
                  <div className="flex items-center gap-1.5 pt-1">
                    <span className="flex items-center text-amber-500">
                      <Star className="w-3.5 h-3.5 fill-current" />
                    </span>
                    <span className="text-xs font-bold text-slate-700">{dentist.rating.toFixed(1)}</span>
                    <span className="text-slate-300 text-[10px]">|</span>
                    <span className="text-[10px] text-slate-400 font-medium">({dentist.reviewsCount} сын-пикир)</span>
                  </div>

                  {/* Expandable bio block */}
                  {dentist.bio && (
                    <div className="pt-2 border-t border-slate-100 mt-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setExpandedBioId(expandedBioId === dentist.id ? null : dentist.id);
                        }}
                        className="text-[10.5px] font-bold text-teal-600 hover:text-teal-700 flex items-center gap-1 cursor-pointer transition-all uppercase tracking-normal"
                      >
                        <BookOpen className="w-3 h-3 text-teal-600" />
                        <span>{expandedBioId === dentist.id ? 'Жабуу ✖' : 'Кыскача өмүр баяны 📖'}</span>
                      </button>

                      {expandedBioId === dentist.id && (
                        <div className="mt-2.5 p-3.5 bg-slate-50 border border-slate-200/60 rounded-xl text-[11px] text-slate-600 leading-relaxed font-semibold relative overflow-hidden transition-all duration-300">
                          {dentist.id === 'd-1' ? (
                            <div className="space-y-2">
                              <div className="flex items-center gap-1 px-2 py-0.5 bg-teal-100/60 text-teal-900 rounded-md text-[9px] font-extrabold uppercase w-max tracking-wider">
                                <Quote className="w-2.5 h-2.5 text-teal-700" />
                                <span>Династиялык мурас</span>
                              </div>
                              <p className="text-slate-600 text-[11px] leading-relaxed">
                                {dentist.bio}
                              </p>
                              <div className="block border-t border-slate-200/50 pt-2 mt-2 font-bold text-teal-900 italic text-[10px] leading-tight">
                                "Ата мурасын жана кадырман эмгегин татыктуу улантуу - биздин ак милдет!"
                              </div>
                            </div>
                          ) : (
                            <p className="text-slate-600">
                              {dentist.bio}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Availability calendar line */}
                <div className="space-y-1">
                  <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                    <CalendarDays className="w-3.5 h-3.5 text-slate-400" />
                    <span>Кабыл алуу күндөрү:</span>
                  </div>
                  <div className="flex flex-wrap gap-1 pt-1 session-days">
                    {dentist.availableDays.map(day => (
                      <span
                        key={day}
                        className="px-2 py-0.5 rounded bg-slate-50 border border-slate-150 text-[10px] font-bold text-slate-600 scale-95"
                      >
                        {day.substring(0, 3)}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Call to Booking action */}
                <button
                  onClick={() => handleSelectDoctor(dentist.fullName, dentist.id)}
                  className="w-full py-2.5 rounded-xl border border-teal-500 text-teal-600 bg-white hover:bg-teal-500 hover:text-white font-bold text-xs transition-colors cursor-pointer text-center block"
                >
                  Ушул дарыгерге жазылуу
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
