import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PriceEstimator } from './components/PriceEstimator';
import { DentistTeam } from './components/DentistTeam';
import { BookingForm } from './components/BookingForm';
import { CabinetNeeds } from './components/CabinetNeeds';
import { SocialHub } from './components/SocialHub';
import { Reviews } from './components/Reviews';
import { ChatBot } from './components/ChatBot';
import { AppletBooking } from './types';
import { CLINIC_DENTISTS, DENTAL_SERVICES, TWOGIS_INFO } from './data';
import { 
  Calendar, 
  MapPin, 
  Phone, 
  Clock, 
  Info, 
  Trash2, 
  CheckCircle2, 
  Stethoscope, 
  Award, 
  Sparkles, 
  Smile,
  Instagram,
  Vote,
  HelpCircle
} from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [bookings, setBookings] = useState<AppletBooking[]>([]);
  
  // Highlighting selection variables across modules
  const [preSelectedServiceId, setPreSelectedServiceId] = useState<string | undefined>(undefined);
  const [preSelectedDentistId, setPreSelectedDentistId] = useState<string | undefined>(undefined);

  // Initialize and list persisted bookings from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('dent_house_bookings');
      if (stored) {
        setBookings(JSON.parse(stored));
      }
    } catch (e) {
      console.warn('Could not load localStorage bookings:', e);
    }
  }, []);

  const handleBookingCreated = (newBooking: AppletBooking) => {
    const updated = [newBooking, ...bookings];
    setBookings(updated);
    try {
      localStorage.setItem('dent_house_bookings', JSON.stringify(updated));
    } catch (e) {
      console.warn('Could not store booking in localStorage:', e);
    }
    
    // Auto scroll to bookings listing tab to highlight they succeeded
    setTimeout(() => {
      const bookingsEl = document.getElementById('bookings');
      if (bookingsEl) {
        bookingsEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 1500);
  };

  const handleRemoveBooking = (id: string) => {
    if (confirm('Сиз чын эле бул кабыл алуу жазылуусун өчүрүүнү каалайсызбы?')) {
      const updated = bookings.filter(b => b.id !== id);
      setBookings(updated);
      try {
        localStorage.setItem('dent_house_bookings', JSON.stringify(updated));
      } catch (e) {
        console.warn('Could not update localStorage bookings:', e);
      }
    }
  };

  const handlePlanSelectedFromEstimator = (serviceId: string) => {
    setPreSelectedServiceId(serviceId);
  };

  const handleDentistSelectedFromTeam = (dentistId: string) => {
    setPreSelectedDentistId(dentistId);
  };

  const clearPreSelections = () => {
    setPreSelectedServiceId(undefined);
    setPreSelectedDentistId(undefined);
  };

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-teal-500 selection:text-white">
      {/* Dynamic Header */}
      <Header onNavigate={scrollToSection} activeSection={activeSection} />

      {/* Hero Visual Banner */}
      <Hero 
        onBookNow={() => scrollToSection('booking-section')} 
        onExploreServices={() => scrollToSection('services')} 
      />

      {/* Sticky Quick Contact Panel */}
      <div className="bg-teal-50/50 py-3 border-y border-teal-100/50">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-bold text-teal-900">
          <div className="flex flex-wrap items-center justify-center gap-6">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>Оштун Эң сонун тиш доктурлары</span>
            </span>
            <span className="hidden md:flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-teal-600" />
              <span>Раззаков көчөсү, 30/1</span>
            </span>
          </div>
          <div className="flex gap-4">
            <a href={`tel:${TWOGIS_INFO.phones[0]}`} className="hover:text-teal-700 underline font-mono">
              {TWOGIS_INFO.phones[0]}
            </a>
            <a href={TWOGIS_INFO.link2gis} target="_blank" rel="noopener noreferrer" className="hover:text-teal-700 underline">
              2ГИС Багыт алуу
            </a>
          </div>
        </div>
      </div>

      <main className="flex-1">
        
        {/* Core Services visual showcase list */}
        <section id="services" className="py-16 bg-white scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
              <span className="px-3 py-1 bg-teal-100 text-teal-800 rounded-full text-[10px] font-bold uppercase tracking-wider">
                Жогорку Сапаттагы Кызмат Өлчөмү
              </span>
              <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">Популярдуу Кызматтарыбыз</h2>
              <p className="text-slate-500 text-sm font-medium leading-relaxed">
                Дент Хоус тиш клиникасы бардык курактагы бейтаптар үчүн комплекстүү заманбап дарылоону сунуштайт. 
                Ар бир адамга жеке мамиле жасалат.
              </p>
            </div>

            {/* Quick Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {DENTAL_SERVICES.filter(s => s.popular).map(srv => (
                <div key={srv.id} className="p-6 rounded-2xl bg-slate-50 border border-slate-150 relative overflow-hidden group hover:border-teal-500 hover:bg-teal-50/10 transition-all">
                  <div className="absolute top-0 right-0 bg-teal-500 text-white text-[9px] font-bold uppercase py-1 px-3.5 rounded-bl-xl tracking-wider">
                    Эң Популярдуу
                  </div>
                  
                  <span className="text-[10px] text-teal-700 uppercase font-extrabold tracking-widest">{srv.category}</span>
                  <h3 className="text-sm sm:text-base font-extrabold text-slate-800 leading-snug mt-2">{srv.name}</h3>
                  <p className="text-xs text-slate-500 font-medium leading-relaxed mt-2">{srv.description}</p>
                  
                  <div className="border-t border-slate-200 border-dashed pt-4 mt-4 flex items-center justify-between text-xs font-bold">
                    <div>
                      <span className="text-slate-400 block font-semibold text-[10px] uppercase">Убактысы:</span>
                      <span className="text-slate-700">~{srv.durationMinutes} мүнөт</span>
                    </div>
                    <div className="text-right">
                      <span className="text-slate-400 block font-semibold text-[10px] uppercase">Баасы:</span>
                      <span className="text-teal-605 text-sm font-extrabold text-teal-600">{srv.priceKyrgyzSoms.toLocaleString()} сом</span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      handlePlanSelectedFromEstimator(srv.id);
                      scrollToSection('booking-section');
                    }}
                    className="w-full mt-4 py-2 bg-white group-hover:bg-teal-500 group-hover:text-white border border-slate-205 transition-colors text-slate-700 font-bold text-xs rounded-xl"
                  >
                    Азыр ушуга жазылуу
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Budget Estimator section */}
        <PriceEstimator onPlanSelected={handlePlanSelectedFromEstimator} />

        {/* Dentist Team section */}
        <DentistTeam onDentistSelect={handleDentistSelectedFromTeam} />

        {/* What to pack inside Cabinet component requested by user */}
        <CabinetNeeds />

        {/* Dynamic Online Booking ticket engine */}
        <div className="py-16 bg-white border-t border-slate-100 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <BookingForm 
              onBookingCreated={handleBookingCreated}
              preSelectedServiceId={preSelectedServiceId}
              preSelectedDentistId={preSelectedDentistId}
              clearPreSelection={clearPreSelections}
            />
          </div>
        </div>

        {/* Bookings historical listing tab */}
        <section id="bookings" className="py-16 bg-slate-900 text-white border-t border-slate-950 scroll-mt-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto space-y-6">
              <div className="text-center space-y-2">
                <span className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-full text-teal-400 text-[10px] font-bold uppercase tracking-wider">
                  Ишенимдүү электрондук билеттер
                </span>
                <h2 className="text-2xl sm:text-3xl font-black">Менин активдүү жазылууларым</h2>
                <p className="text-xs sm:text-sm text-slate-400 font-semibold leading-relaxed">
                  Бул жерде Сиз тиркемеде акыркы жолу толтурган жазууларыңыз сакталат. 
                  Аларды каалаган учурда администратор менен телефон аркылуу өзгөртө аласыз.
                </p>
              </div>

              {bookings.length > 0 ? (
                <div className="space-y-4">
                  {bookings.map((book) => {
                    const matchedService = DENTAL_SERVICES.find(s => s.id === book.serviceId);
                    const matchedDentist = CLINIC_DENTISTS.find(d => d.id === book.dentistId);
                    
                    return (
                      <div 
                        key={book.id} 
                        className="bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:bg-white/10 transition-colors"
                        id={`user-stored-ticket-${book.id}`}
                      >
                        <div className="space-y-2 flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="px-2 py-0.5 rounded-md bg-teal-500/20 text-teal-350 text-[10px] font-bold tracking-wider uppercase font-mono">
                              ID: {book.id}
                            </span>
                            <span className="px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-300 text-[10px] font-bold uppercase">
                              Статус: Сүйлөшүлүүдө ({book.status})
                            </span>
                          </div>

                          <div className="space-y-0.5">
                            <h4 className="text-xs sm:text-sm font-extrabold text-slate-200">
                              Кызмат: {matchedService ? matchedService.name : 'Стоматологиялык кабыл алуу'}
                            </h4>
                            <p className="text-xs text-slate-400 font-bold">
                              Дарыгер: {matchedDentist ? matchedDentist.fullName : 'Башкы дарыгер'} ({matchedDentist?.specialization})
                            </p>
                          </div>

                          <div className="flex gap-4 text-[11px] font-bold text-slate-350">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5 text-teal-400" />
                              <span>Күнү: {book.appointmentDate}</span>
                            </span>
                            <span>|</span>
                            <span>Саат убактысы: {book.appointmentTime}</span>
                          </div>

                          {book.patientName && (
                            <div className="text-[11px] text-slate-400 font-medium">
                              Бейтап: <span className="font-extrabold text-slate-300">{book.patientName}</span> ({book.patientPhone})
                            </div>
                          )}
                        </div>

                        <div className="flex sm:flex-col items-end justify-between w-full sm:w-auto shrink-0 border-t sm:border-t-0 border-white/10 pt-3 sm:pt-0">
                          <div className="text-right pb-2 hidden sm:block">
                            <span className="text-[9px] text-slate-400 block tracking-widest uppercase">Болжолдуу наркы</span>
                            <span className="text-base font-black text-rose-300 font-mono">
                              {matchedService ? matchedService.priceKyrgyzSoms.toLocaleString() : '0'} сом
                            </span>
                          </div>
                          
                          <button
                            onClick={() => handleRemoveBooking(book.id)}
                            className="p-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/30 text-rose-350 hover:text-white text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                            title="Өчүрүү"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Жазууну кайтаруу</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-12 rounded-2xl border-2 border-dashed border-white/5 text-center text-slate-500 font-semibold">
                  <Calendar className="w-12 h-12 text-slate-650 mx-auto mb-3" />
                  <p className="text-sm">Азырынча активдүү онлайн жазылууларыңыз катталбаптыр.</p>
                  <p className="text-[11px] text-slate-600 mt-1">Оңой эле жогорудагы менюдан керектүү кызматты тандап, секундада толтуруп коюңуз!</p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Dynamic Patient Reviews section connected directly to 2GIS */}
        <Reviews />

        {/* Social presence hub (2GIS, Instagram, Tiktok) */}
        <SocialHub />

      </main>

      {/* Primary Footer Section */}
      <footer className="bg-slate-950 text-white py-12 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-teal-500 flex items-center justify-center text-white font-extrabold text-sm">
                DH
              </div>
              <span className="font-extrabold text-lg tracking-tight">DENT <span className="text-teal-400">HOUSE</span></span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed font-semibold">
              Оштогу эң алдыңкы жана оорусуз медициналык стоматологиялык кызмат көрсөтүүлөр жыйындысы. 
              Жылмайыңыз, Сиз биз менен коопсуз жайдасыз!
            </p>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase text-teal-400 tracking-wider mb-3">Тез Багыттар</h4>
            <ul className="space-y-2 text-xs font-semibold text-slate-350">
              <li>
                <button onClick={() => scrollToSection('services')} className="hover:text-white transition-colors">Кызматтар</button>
              </li>
              <li>
                <button onClick={() => scrollToSection('estimator')} className="hover:text-white transition-colors">Калькулятор</button>
              </li>
              <li>
                <button onClick={() => scrollToSection('doctors')} className="hover:text-white transition-colors">Дарыгерлер курамы</button>
              </li>
              <li>
                <button onClick={() => scrollToSection('cabinet-needs')} className="hover:text-white transition-colors">Кабинет жабдылышы</button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase text-teal-400 tracking-wider mb-3">Биздин Желелер</h4>
            <ul className="space-y-2 text-xs font-semibold text-slate-350">
              <li>
                <a href={TWOGIS_INFO.link2gis} target="_blank" rel="noopener noreferrer" className="hover:text-teal-300 transition-colors flex items-center gap-1">
                  <span>2ГИС Ош Тармагы</span>
                  <span className="text-slate-500">↗</span>
                </a>
              </li>
              <li>
                <a href={TWOGIS_INFO.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-teal-300 transition-colors flex items-center gap-1">
                  <span>Instagram баракчабыз</span>
                  <span className="text-slate-500">↗</span>
                </a>
              </li>
              <li>
                <a href={TWOGIS_INFO.tiktok} target="_blank" rel="noopener noreferrer" className="hover:text-teal-300 transition-colors flex items-center gap-1">
                  <span>TikTok каналыбыз</span>
                  <span className="text-slate-500">↗</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase text-teal-400 tracking-wider mb-3">Байланыш & Дарек</h4>
            <p className="text-xs text-slate-350 leading-relaxed font-semibold">
              Ош шаары, Раззаков көчөсү, 30/1 <br />
              Тел: {TWOGIS_INFO.phones[0]} <br />
              Күн сайын: 09:00 - 20:00 <br />
              <span className="text-teal-400 text-[10px] mt-2 block font-extrabold uppercase">Лицензия №007530-КР</span>
            </p>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-900 mt-8 pt-4 text-center text-[10px] font-semibold text-slate-500">
          <p>© 2026 Dent House - «Дент Хоус» жеке клиникасы. Ар бир укук мыйзам тарабынан корголгон.</p>
        </div>
      </footer>

      {/* Floating Smart Dent House AI Chatbot */}
      <ChatBot />
    </div>
  );
}
