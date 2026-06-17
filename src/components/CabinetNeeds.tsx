import React, { useState } from 'react';
import { 
  CheckSquare, 
  Square, 
  Wrench, 
  ShieldCheck, 
  HeartHandshake, 
  DollarSign, 
  TrendingUp, 
  Award,
  Sparkles,
  Layers,
  Thermometer,
  Coffee,
  CheckCircle2,
  ListCollapse
} from 'lucide-react';

interface CabinetItem {
  id: string;
  name: string;
  category: 'core' | 'tools' | 'sterilization' | 'comfort';
  required: boolean;
  estPriceKgs: number;
  description: string;
}

export const CabinetNeeds: React.FC = () => {
  const [checkedIds, setCheckedIds] = useState<string[]>(['it-1', 'it-2', 'it-7']);
  const [activeTab, setActiveTab] = useState<'all' | 'core' | 'tools' | 'sterilization' | 'comfort'>('all');
  const [showEstimatedBudget, setShowEstimatedBudget] = useState(false);

  const cabinetItems: CabinetItem[] = [
    // Core equipment
    {
      id: 'it-1',
      name: 'Заманбап стоматологиялык кресло (Установка)',
      category: 'core',
      required: true,
      estPriceKgs: 320000,
      description: 'Пациенттин жайлуу жатышы, дарыгердин иштөө панели, педаль башкаруусу, суу агызуучу жана шилекей соргуч комплекси менен.'
    },
    {
      id: 'it-2',
      name: 'Безмасляный компрессор (Тынч иштөөчү)',
      category: 'core',
      required: true,
      estPriceKgs: 45000,
      description: 'Шлангыларга жана турбинага кургак, таза басымдуу аба берүүчү негизги кыймылдаткыч.'
    },
    {
      id: 'it-3',
      name: 'Денталдык рентген аппараты же Визиограф',
      category: 'core',
      required: true,
      estPriceKgs: 110000,
      description: 'Тиштин тамырын, сөөк түзүлүшүн дароо компьютердин экранынан 4D форматта текшерүү үчүн зарыл.'
    },
    {
      id: 'it-4',
      name: 'Гелиополимеризациялык лампа (Светодиоддук)',
      category: 'core',
      required: true,
      estPriceKgs: 8500,
      description: 'Заманбап световой гелио-пломбаларды, винирлерди бир нече секундда бекем катыруучу ультра-кызгылт курал.'
    },
    
    // Tools and instruments
    {
      id: 'it-5',
      name: 'Турбиналык жана микромотордук наконечниктер жыйындысы',
      category: 'tools',
      required: true,
      estPriceKgs: 22000,
      description: 'Тишти тазалап бургулоочу жогорку ылдамдыктагы (минутуна 350,000 айлануу) тиш доктурдун негизги колу.'
    },
    {
      id: 'it-6',
      name: 'Ультраүн скалери (Тиш таштарын тазалоо үчүн)',
      category: 'tools',
      required: true,
      estPriceKgs: 15000,
      description: 'Тиштин катмарын, пигментин жана бактерияларды эмалга зыян тийгизбей титирөө аркылуу жок кылуучу курал.'
    },
    {
      id: 'it-7',
      name: 'Врачтын негизги диагностикалык топтому',
      category: 'tools',
      required: true,
      estPriceKgs: 4500,
      description: 'Күзгү, стоматологиялык зонд, кычкач (пинцет), гладилка жана экскаваторлор.'
    },

    // Sterilization
    {
      id: 'it-8',
      name: 'Автоклав же Кургак буу стерилизатору (Б-класс)',
      category: 'sterilization',
      required: true,
      estPriceKgs: 140000,
      description: 'Бардык колдонулган темир шаймандарды жогорку басымда жана 134°C уулуулукту жана бактерияларды 100% жок кылуучу жабдык.'
    },
    {
      id: 'it-9',
      name: 'Ультрафиолет камерасы (Стерилдүүлүктү сактоо)',
      category: 'sterilization',
      required: true,
      estPriceKgs: 12000,
      description: 'Стерилденген аспаптарды кабыл алуу учуруна чейин ачык микроптордон ишенимдүү сактоочу куту.'
    },
    {
      id: 'it-10',
      name: 'Шаймандарды таңгактоочу (упаковочный) аппарат',
      category: 'sterilization',
      required: false,
      estPriceKgs: 18000,
      description: 'Ар бир куралды жекече гигиеналык пакетке салып ширетүүчү заманбап зарылчылык.'
    },

    // Comfort and safety
    {
      id: 'it-11',
      name: 'Пациент үчүн интерактивдүү дисплей / Экран',
      category: 'comfort',
      required: false,
      estPriceKgs: 25000,
      description: 'Дарылоо учурунда рентген сүрөттөрдү чоңойтуп көрсөтүү же бейтап үчүн эс алдыруучу видеолорду ойнотуу.'
    },
    {
      id: 'it-12',
      name: 'Автоматташтырылган бахила берүүчү аппарат',
      category: 'comfort',
      required: false,
      estPriceKgs: 8000,
      description: 'Клиниканын тазалыгын жана жогорку гигиеналык маданиятын камсыздоочу элемент.'
    },
    {
      id: 'it-13',
      name: 'Бактерициддик аба тазалагыч (Рециркулятор)',
      category: 'sterilization',
      required: true,
      estPriceKgs: 14000,
      description: 'Кабинеттин абасындагы вирустарды жана жагымсыз жыттарды күнү-түнү чыпкалап туруучу жабдык.'
    }
  ];

  const handleToggleItem = (id: string) => {
    if (checkedIds.includes(id)) {
      setCheckedIds(checkedIds.filter(item => item !== id));
    } else {
      setCheckedIds([...checkedIds, id]);
    }
  };

  const filteredItems = activeTab === 'all' 
    ? cabinetItems 
    : cabinetItems.filter(item => item.category === activeTab);

  // Math totals
  const totalItemCount = cabinetItems.length;
  const checkedPriceSum = cabinetItems
    .filter(item => checkedIds.includes(item.id))
    .reduce((sum, item) => sum + item.estPriceKgs, 0);

  const fullCabinetEstPrice = cabinetItems.reduce((sum, item) => sum + item.estPriceKgs, 0);

  return (
    <section id="cabinet-needs" className="py-16 bg-gradient-to-b from-white to-teal-50/40 border-t border-slate-150 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Introduction */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 border border-amber-200 text-amber-800 rounded-full text-xs font-bold uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5 text-amber-600" />
            <span>Кабинет Жабдылышы</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 tracking-tight">
            Стоматологиялык кабинетке эмнелер керек?
          </h2>
          <p className="text-slate-500 text-sm font-medium leading-relaxed">
            Заманбап стоматологиялык кабинети ачканга же тажрыйбалуу клиниканы стандартка ылайыктоого зарыл болгон негизги техникалык жабдыктар жана аспаптар. 
            Дент Хоуста биз колдонгон инновациялык шаймандар тизмеси.
          </p>
        </div>

        {/* Dynamic Checklist statistics card */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden mb-8 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-100">
          <div className="p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center font-black text-lg">
              {checkedIds.length} / {totalItemCount}
            </div>
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wide">Тандалган жабдуулар</div>
              <div className="text-sm font-black text-slate-800">интерактивдүү ченем</div>
            </div>
          </div>
          
          <div className="p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center font-bold">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wide">Негизги Милдеттүүлүк</div>
              <div className="text-sm font-black text-slate-805">Ош Санэпидем стандарттарына шайкеш</div>
            </div>
          </div>

          <div className="p-5 flex flex-col justify-center">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Тандалган баасы:</span>
              <span className="text-xs text-teal-600 hover:underline cursor-pointer font-bold" onClick={() => setShowEstimatedBudget(!showEstimatedBudget)}>
                {showEstimatedBudget ? 'жашыруу' : 'талдоо'}
              </span>
            </div>
            <div className="text-lg font-black text-slate-900 font-mono">
              ~ {checkedPriceSum.toLocaleString()} сом
            </div>
          </div>
        </div>

        {/* Interactive Tab switches */}
        <div className="flex flex-wrap gap-1.5 justify-center mb-6">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
              activeTab === 'all'
                ? 'bg-slate-800 text-white border-slate-800 shadow-md'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            Бардыгы
          </button>
          <button
            onClick={() => setActiveTab('core')}
            className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
              activeTab === 'core'
                ? 'bg-teal-500 text-white border-teal-500 shadow-md'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            Негизги Эмерек/Кресло
          </button>
          <button
            onClick={() => setActiveTab('tools')}
            className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
              activeTab === 'tools'
                ? 'bg-amber-500 text-white border-amber-500 shadow-md'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            Аспаптар жана Насадкалар
          </button>
          <button
            onClick={() => setActiveTab('sterilization')}
            className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
              activeTab === 'sterilization'
                ? 'bg-rose-500 text-white border-rose-500 shadow-md'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            Стерилизация & Санитария
          </button>
          <button
            onClick={() => setActiveTab('comfort')}
            className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
              activeTab === 'comfort'
                ? 'bg-indigo-500 text-white border-indigo-500 shadow-md'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            Пациентке заманбап Жайлуулук
          </button>
        </div>

        {/* Dynamic checklist elements list inside neat grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.map(item => {
            const isChecked = checkedIds.includes(item.id);
            return (
              <div
                key={item.id}
                onClick={() => handleToggleItem(item.id)}
                className={`p-4 rounded-2xl bg-white border cursor-pointer select-none transition-all flex items-start gap-3 hover:-translate-y-0.5 ${
                  isChecked 
                    ? 'border-teal-500 bg-teal-50/5 shadow-sm' 
                    : 'border-slate-150 hover:border-slate-200'
                }`}
                id={`cabinet-item-card-${item.id}`}
              >
                {/* Visual Check Indicator */}
                <div className="shrink-0 mt-0.5">
                  {isChecked ? (
                    <CheckSquare className="w-5 h-5 text-teal-600" />
                  ) : (
                    <Square className="w-5 h-5 text-slate-300 hover:text-slate-400" />
                  )}
                </div>

                <div className="flex-1 space-y-1 min-w-0">
                  <div className="flex justify-between items-start gap-1.5">
                    <h3 className="text-xs sm:text-sm font-extrabold text-slate-800 leading-snug truncate">
                      {item.name}
                    </h3>
                    <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold uppercase shrink-0 ${
                      item.required ? 'bg-rose-50 text-rose-700 border border-rose-100' : 'bg-slate-50 text-slate-500'
                    }`}>
                      {item.required ? 'Милдеттүү' : 'Сунушталат'}
                    </span>
                  </div>
                  
                  <p className="text-[11px] text-slate-500 font-medium leading-normal">
                    {item.description}
                  </p>
                  
                  <div className="pt-1 flex items-center justify-between text-[10px] font-bold">
                    <span className="text-slate-400">Болжолдуу баасы:</span>
                    <span className="text-teal-600 font-mono font-black">{item.estPriceKgs.toLocaleString()} сом</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Information box on how Dent House secures hygienic safety */}
        <div className="mt-8 bg-gradient-to-r from-teal-800 to-cyan-900 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden">
          {/* subtle decorations */}
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/5 rounded-full pointer-events-none blur-xl" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-3">
              <span className="inline-block px-3 py-1 rounded bg-teal-500 text-white text-[10px] font-bold uppercase tracking-wider">
                Дент Хоус Санитардык Коопсуздугу
              </span>
              <h3 className="text-xl sm:text-2xl font-black">
                Биз ар бир инструментти 4 баскычтуу стерилизациядан өткөрөбүз
              </h3>
              <p className="text-sm text-teal-100/90 leading-relaxed font-semibold">
                Бейтаптардын ден соолугу жана коопсуздугу биз үчүн биринчи кезектеги милдет. 
                Биздин кабинеттер Санитардык-эпидемиологиялык көзөмөл борборунун уруксат кагаздарына жана талаптарга толугу менен жооп берет. 
                Ар бир стоматологиялык кабыл алуу үчүн жеке стерилдүү комплекттер ачылат.
              </p>
            </div>
            
            <div className="lg:col-span-4 grid grid-cols-2 gap-3 w-full">
              <div className="bg-white/10 rounded-2xl p-3 text-center border border-white/5 space-y-1">
                <span className="text-teal-300 font-black text-xl block">134°C</span>
                <span className="text-[10px] text-slate-200 font-medium block">Ишенимдүү автоклав басымы</span>
              </div>
              <div className="bg-white/10 rounded-2xl p-3 text-center border border-white/5 space-y-1">
                <span className="text-teal-300 font-black text-xl block">100%</span>
                <span className="text-[10px] text-slate-200 font-medium block">Бир жолу колдонулуучу ийне, шилекей соргучтар</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
