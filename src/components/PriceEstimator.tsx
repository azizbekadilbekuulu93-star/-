import React, { useState } from 'react';
import { DENTAL_SERVICES } from '../data';
import { DentalService } from '../types';
import { Calculator, Check, Plus, Trash2, Smile, Sparkles, AlertCircle, HelpCircle } from 'lucide-react';

interface PriceEstimatorProps {
  onPlanSelected: (serviceId: string) => void;
}

type ZoneId = 'front' | 'chewing' | 'surgery' | 'kid';

interface ToothZone {
  id: ZoneId;
  label: string;
  symptoms: string;
  recommendedCategories: string[];
}

export const PriceEstimator: React.FC<PriceEstimatorProps> = ({ onPlanSelected }) => {
  // Budget selections state
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');
  
  // Interactive Zone Selector State
  const [selectedZone, setSelectedZone] = useState<ZoneId | null>(null);

  const toothZones: ToothZone[] = [
    {
      id: 'front',
      label: 'Алдыңкы эстетикалык тиштер',
      symptoms: 'Тиштин саргайышы, сыныгы, кыйшыктыгы же Голливуд жылмаюуну каалоо',
      recommendedCategories: ['ортопедия', 'ортодонтия']
    },
    {
      id: 'chewing',
      label: 'Арткы чайноочу тиштер',
      symptoms: 'Тамак чайнаганда оорутуу, кариес, жууп жаткандагы сезгичтик',
      recommendedCategories: ['терапия']
    },
    {
      id: 'surgery',
      label: 'Тиштин жоктугу / Алуу керек',
      symptoms: 'Тиштин катуу кыйрашы же андан ажыроо, имплант орнотуу зарылчылыгы',
      recommendedCategories: ['хирургия']
    },
    {
      id: 'kid',
      label: 'Сут тиштер (Балдар үчүн)',
      symptoms: 'Баланын тишинин оорушу же кариестин алдын алуу',
      recommendedCategories: ['балдар']
    }
  ];

  // Services filtering logic
  const filteredServices = DENTAL_SERVICES.filter(service => {
    // 1. Filter by search query
    const matchSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        service.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    // 2. Filter by tab category
    const matchCategory = activeCategoryFilter === 'all' || service.category === activeCategoryFilter;
    
    // 3. Filter by interactive zone selection
    let matchZone = true;
    if (selectedZone) {
      const zone = toothZones.find(z => z.id === selectedZone);
      if (zone) {
        matchZone = zone.recommendedCategories.includes(service.category);
      }
    }

    return matchSearch && matchCategory && matchZone;
  });

  const handleToggleService = (serviceId: string) => {
    if (selectedServiceIds.includes(serviceId)) {
      setSelectedServiceIds(selectedServiceIds.filter(id => id !== serviceId));
    } else {
      setSelectedServiceIds([...selectedServiceIds, serviceId]);
    }
  };

  const handleRemoveService = (serviceId: string) => {
    setSelectedServiceIds(selectedServiceIds.filter(id => id !== serviceId));
  };

  const handleClearCart = () => {
    setSelectedServiceIds([]);
  };

  const handleSelectZone = (zoneId: ZoneId) => {
    if (selectedZone === zoneId) {
      setSelectedZone(null); // toggle off
    } else {
      setSelectedZone(zoneId);
      setActiveCategoryFilter('all'); // reset standard tab to show zone recommendation
    }
  };

  // Aggregated pricing
  const selectedServices = DENTAL_SERVICES.filter(s => selectedServiceIds.includes(s.id));
  const totalSum = selectedServices.reduce((acc, s) => acc + s.priceKyrgyzSoms, 0);

  const handleBookSelected = () => {
    if (selectedServiceIds.length === 0) {
      alert('Алгач баа эсептегичке бир же бир нече тиш кызматын тандаңыз!');
      return;
    }
    // Pre-select the first planned service and scroll
    onPlanSelected(selectedServiceIds[0]);
    const bookingForm = document.getElementById('booking-section');
    if (bookingForm) {
      bookingForm.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const categories = [
    { id: 'all', label: 'Бардыгы' },
    { id: 'терапия', label: 'Терапия' },
    { id: 'ортодонтия', label: 'Брекеттер/Ортодонтия' },
    { id: 'ортопедия', label: 'Винирлер/Ортопедия' },
    { id: 'хирургия', label: 'Хирургия/Импланттар' },
    { id: 'балдар', label: 'Балдар тиш бөлүмү' }
  ];

  return (
    <section id="estimator" className="py-16 bg-slate-50/70 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center md:text-left md:flex md:items-end md:justify-between mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-100 text-teal-800 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
              <Calculator className="w-3.5 h-3.5" />
              <span>Ыңгайлуу Финансылык Ачыктык</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 tracking-tight">
              Интерактивдүү тиш дарылоо калькулятору
            </h2>
            <p className="text-slate-500 text-sm font-medium max-w-2xl mt-1.5">
              Тиш дарылоого сарпталуучу каражатты алдын ала боолгоп, бюджетти туура эсептеңиз. 
              Жашыруун төлөмдөр жок — баары ачык көрсөтүлгөн!
            </p>
          </div>
        </div>

        {/* Interactive Zone Anatomy Selector */}
        <div className="bg-white rounded-3xl border border-slate-150 p-6 shadow-md mb-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-4 text-center lg:text-left space-y-3">
            <span className="inline-block px-2.5 py-1 rounded bg-teal-50 text-teal-700 text-xs font-bold uppercase tracking-wide">
              Экспресс-Диагностика
            </span>
            <h3 className="text-lg font-extrabold text-slate-800">Кайсы тишиңиз тынчсыздандырат?</h3>
            <p className="text-xs text-slate-500 font-medium pb-2">
              Тиштин зонасын тандасаңыз, калькулятор сунушталган кызматтарды дароо чыпкалап берет.
            </p>

            {/* Selected zone indicator details */}
            {selectedZone ? (
              <div className="bg-amber-50/80 rounded-xl p-3 border border-amber-100 text-left">
                <div className="flex items-center gap-1.5 font-bold text-amber-850 text-xs">
                  <Sparkles className="w-4 h-4 text-amber-600 flex-shrink-0" />
                  <span>Тандалган зона сунушу:</span>
                </div>
                <div className="text-[11px] text-slate-600 mt-1 font-medium italic leading-snug">
                  "{toothZones.find(z => z.id === selectedZone)?.symptoms}"
                </div>
                <button
                  onClick={() => setSelectedZone(null)}
                  className="text-[10px] text-teal-600 font-bold hover:underline mt-2 block"
                >
                  Чыпканы тазалоо жана баарын көрүү
                </button>
              </div>
            ) : (
              <div className="bg-blue-50/50 rounded-xl p-3.5 border border-blue-100/50 text-left flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                <span className="text-[11px] text-slate-500 leading-normal font-medium">
                  Оң жактагы схемада өзүңүзгө тиешелүү курактык же клиникалык аянтчаны чыкылдатыңыз.
                </span>
              </div>
            )}
          </div>

          {/* Interactive buttons simulating tooth schematic */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-3 w-full">
            {toothZones.map(zone => {
              const isActive = selectedZone === zone.id;
              return (
                <div
                  key={zone.id}
                  onClick={() => handleSelectZone(zone.id)}
                  className={`p-4 rounded-2xl border-2 transition-all cursor-pointer select-none text-center flex flex-col justify-between h-36 ${
                    isActive 
                      ? 'border-teal-500 bg-teal-50/30 shadow-md transform scale-[1.03]'
                      : 'border-slate-100 bg-slate-50/50 hover:bg-slate-50 hover:border-slate-200'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <span className={`w-2.5 h-2.5 rounded-full ${
                      zone.id === 'front' ? 'bg-indigo-400' :
                      zone.id === 'chewing' ? 'bg-amber-400' :
                      zone.id === 'surgery' ? 'bg-rose-400' : 'bg-emerald-400'
                    }`} />
                    {isActive && <Check className="w-4 h-4 text-teal-600" />}
                  </div>
                  <div className="my-2">
                    <div className="text-xs font-extrabold text-slate-800 leading-tight">{zone.label}</div>
                  </div>
                  <div className="text-[9px] text-slate-400 tracking-wider uppercase font-bold">
                    {isActive ? 'Жигердүү чыпка' : 'Чыкылдатыңыз'}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Calculator Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Services selector sidebar */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Filtering Utilities */}
            <div className="bg-white rounded-2xl p-4 border border-slate-150 shadow-sm flex flex-col sm:flex-row gap-3 items-center justify-between">
              
              {/* Tabs */}
              <div className="flex flex-wrap gap-1 w-full sm:w-auto">
                {categories.slice(0, 3).map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setActiveCategoryFilter(cat.id);
                      setSelectedZone(null); // clear zone when selecting regular categories
                    }}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all ${
                      activeCategoryFilter === cat.id && !selectedZone
                        ? 'bg-slate-800 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Search input */}
              <div className="relative w-full sm:w-48">
                <input
                  type="text"
                  placeholder="Тишти кароо..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-8 px-3 rounded-lg border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-teal-500 bg-slate-50/50"
                />
              </div>
            </div>

            {/* Category selection overflow for rest of categories */}
            <div className="flex gap-1 overflow-x-auto pb-1 max-w-full">
              {categories.slice(3).map(cat => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveCategoryFilter(cat.id);
                    setSelectedZone(null);
                  }}
                  className={`px-3 py-1 bg-white rounded-lg border text-[11px] font-bold shrink-0 transition-colors ${
                    activeCategoryFilter === cat.id && !selectedZone
                      ? 'border-slate-800 text-slate-800 bg-slate-50'
                      : 'border-slate-150 text-slate-500 hover:border-slate-350'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Filtered Services List */}
            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
              {filteredServices.length > 0 ? (
                filteredServices.map(service => {
                  const isChecked = selectedServiceIds.includes(service.id);
                  return (
                    <div
                      key={service.id}
                      onClick={() => handleToggleService(service.id)}
                      className={`p-4 rounded-2xl bg-white border cursor-pointer select-none transition-all flex items-start gap-3 hover:translate-x-0.5 ${
                        isChecked 
                          ? 'border-teal-500 bg-teal-50/5 hover:bg-teal-50/10' 
                          : 'border-slate-150 hover:border-slate-200'
                      }`}
                    >
                      {/* Checkbox button */}
                      <div className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center border transition-all ${
                        isChecked ? 'bg-teal-500 border-teal-500 text-white' : 'border-slate-300 bg-slate-50'
                      }`}>
                        {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>

                      {/* Info lines */}
                      <div className="flex-1 space-y-1">
                        <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-center gap-1">
                          <h4 className="text-xs sm:text-sm font-extrabold text-slate-800 leading-snug">{service.name}</h4>
                          <span className="text-teal-600 hover:text-teal-700 font-extrabold text-xs sm:text-sm shrink-0 whitespace-nowrap">
                            {service.priceKyrgyzSoms.toLocaleString()} сом
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 font-medium leading-normal">{service.description}</p>
                        <div className="text-[10px] text-slate-400 font-bold uppercase flex gap-3">
                          <span>Убактысы: ~{service.durationMinutes} мүнөт</span>
                          <span>|</span>
                          <span className="text-teal-700 font-bold lowercase">{service.category} салт</span>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="bg-white rounded-2xl border border-slate-150 p-12 text-center text-slate-400 font-bold py-16">
                  Сиз каалаган мааниде тиш дарылоо кызматы азырынча табылган жок
                </div>
              )}
            </div>
          </div>

          {/* Pricing Estimation Cart sidebar */}
          <div className="lg:col-span-5 h-fit sticky top-28 bg-slate-900 text-white rounded-3xl border border-slate-800 shadow-xl overflow-hidden flex flex-col justify-between">
            <div className="p-6 space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 font-extrabold text-teal-400 text-sm">
                  <Calculator className="w-5 h-5 text-teal-400" />
                  <span>Пландоо корзинасы</span>
                </div>
                {selectedServices.length > 0 && (
                  <button
                    onClick={handleClearCart}
                    className="p-1 px-2.5 rounded-lg bg-white/5 hover:bg-white/10 text-rose-400 text-[10px] font-bold transition-all flex items-center gap-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Тазалоо
                  </button>
                )}
              </div>

              {/* Aggregated List or zero feedback */}
              {selectedServices.length > 0 ? (
                <div className="space-y-3 max-h-[240px] overflow-y-auto pr-1">
                  {selectedServices.map(item => (
                    <div key={item.id} className="flex items-start justify-between gap-3 text-xs p-3 rounded-xl bg-white/5 border border-white/5">
                      <div className="min-w-0">
                        <span className="text-[9px] text-teal-400 uppercase font-black block tracking-widest">{item.category}</span>
                        <div className="font-extrabold text-slate-200 leading-snug truncate">{item.name}</div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="font-black text-rose-300">{item.priceKyrgyzSoms.toLocaleString()} сом</div>
                        <button
                          onClick={() => handleRemoveService(item.id)}
                          className="text-[10px] text-white/40 hover:text-rose-400 font-semibold block underline ml-auto mt-0.5 cursor-pointer"
                        >
                          Өчүрүү
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center text-white/30 font-bold border-2 border-dashed border-white/5 rounded-2xl">
                  <Smile className="w-10 h-10 text-white/20 mx-auto mb-2" />
                  <span>Курамыңыз бош, кызматтарды тандаңыз!</span>
                </div>
              )}

              {/* Quick statistics */}
              <div className="border-t border-white/10 pt-4 space-y-2 text-xs font-semibold text-white/60">
                <div className="flex justify-between">
                  <span>Тандалган процедуралар саны:</span>
                  <span className="text-white font-extrabold">{selectedServices.length} даана</span>
                </div>
                <div className="flex justify-between">
                  <span>Накталай эмес төлөм анестезиясы:</span>
                  <span className="text-emerald-400 font-extrabold">АКЫСЫЗ</span>
                </div>
                <div className="flex justify-between">
                  <span>Бөлүп төлөө (Рассрочка):</span>
                  <span className="text-white">Баардык банктар аркылуу</span>
                </div>
              </div>
            </div>

            {/* Total aggregation card and direct submission */}
            <div className="bg-slate-950 p-6 space-y-4">
              <div className="flex justify-between items-baseline">
                <span className="text-xs text-white/60 font-bold uppercase tracking-wider">Жалпы суммасы:</span>
                <span className="text-3xl font-black text-teal-400 font-mono">
                  {totalSum.toLocaleString()} KGS
                </span>
              </div>

              <button
                onClick={handleBookSelected}
                disabled={selectedServices.length === 0}
                className={`w-full py-4 rounded-xl text-center text-sm font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  selectedServices.length > 0
                    ? 'bg-teal-500 hover:bg-teal-400 text-slate-900 font-extrabold shadow-lg shadow-teal-500/20 active:scale-95'
                    : 'bg-white/5 text-white/20 cursor-not-allowed'
                }`}
              >
                <span>Ушул пландар боюнча жазылуу</span>
                <span className="inline-block px-2 py-0.5 rounded-full bg-slate-950 text-white font-mono text-[10px]">
                  {selectedServices.length}
                </span>
              </button>
              <p className="text-[10px] text-white/40 text-center font-medium leading-normal">
                Баалар тиштин бузулуу деңгээлине жараша өзгөрүшү мүмкүн. Консультациядан кийин акыркы чечим кабыл алынат.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
