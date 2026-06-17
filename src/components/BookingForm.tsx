import React, { useState, useEffect } from 'react';
import { Calendar, Clock, User, Phone, FileText, CheckCircle, TicketCheck, Smile, HelpCircle } from 'lucide-react';
import { DENTAL_SERVICES, CLINIC_DENTISTS } from '../data';
import { AppletBooking, DentalService, Dentist } from '../types';

interface BookingFormProps {
  onBookingCreated: (booking: AppletBooking) => void;
  preSelectedServiceId?: string;
  preSelectedDentistId?: string;
  clearPreSelection?: () => void;
}

export const BookingForm: React.FC<BookingFormProps> = ({
  onBookingCreated,
  preSelectedServiceId,
  preSelectedDentistId,
  clearPreSelection
}) => {
  // Service category state
  const [selectedCategory, setSelectedCategory] = useState<string>('терапия');
  const [selectedServiceId, setSelectedServiceId] = useState<string>(DENTAL_SERVICES[0].id);
  const [selectedDentistId, setSelectedDentistId] = useState<string>(CLINIC_DENTISTS[0].id);
  
  // Date and Time slots
  // Format: YYYY-MM-DD
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');
  
  // Patient details
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('+996');
  const [notes, setNotes] = useState('');
  
  // Submission result
  const [isSuccess, setIsSuccess] = useState(false);
  const [createdId, setCreatedId] = useState('');

  // Handle pre-selections
  useEffect(() => {
    if (preSelectedServiceId) {
      const srv = DENTAL_SERVICES.find(s => s.id === preSelectedServiceId);
      if (srv) {
        setSelectedCategory(srv.category);
        setSelectedServiceId(srv.id);
      }
    }
    if (preSelectedDentistId) {
      setSelectedDentistId(preSelectedDentistId);
    }
  }, [preSelectedServiceId, preSelectedDentistId]);

  // Set default date to today or tomorrow
  useEffect(() => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    
    // Set default selected date to tomorrow as YYYY-MM-DD
    const tomorrowStr = tomorrow.toISOString().split('T')[0];
    setSelectedDate(tomorrowStr);
  }, []);

  // Filter services by active category
  const servicesInCategory = DENTAL_SERVICES.filter(
    s => s.category.toLowerCase() === selectedCategory.toLowerCase()
  );

  // Active service object
  const activeService = DENTAL_SERVICES.find(s => s.id === selectedServiceId) || servicesInCategory[0];
  
  // Active dentist object
  const activeDentist = CLINIC_DENTISTS.find(d => d.id === selectedDentistId) || CLINIC_DENTISTS[0];

  // Force selectedTimeSlot to update when dentist changes
  useEffect(() => {
    if (activeDentist && activeDentist.timeSlots.length > 0) {
      setSelectedTimeSlot(activeDentist.timeSlots[0]);
    }
  }, [selectedDentistId]);

  // Phone number formatter hint/handler
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value;
    if (!val.startsWith('+996')) {
      val = '+996';
    }
    setPatientPhone(val);
  };

  const categories = [
    { id: 'терапия', label: 'Терапия' },
    { id: 'ортодонтия', label: 'Ортодонтия' },
    { id: 'ортопедия', label: 'Ортопедия' },
    { id: 'хирургия', label: 'Хирургия' },
    { id: 'балдар', label: 'Балдар үчүн' }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!patientName.trim()) {
      alert('Сураныч, атыңызды жазыңыз');
      return;
    }
    if (patientPhone.length < 10) {
      alert('Сураныч, толук телефон номериңизди киргизиңиз (+996)');
      return;
    }

    const bookingId = `DENT-${Math.floor(100000 + Math.random() * 900000)}`;
    const newBooking: AppletBooking = {
      id: bookingId,
      patientName: patientName.trim(),
      patientPhone: patientPhone.trim(),
      serviceId: activeService.id,
      dentistId: activeDentist.id,
      appointmentDate: selectedDate,
      appointmentTime: selectedTimeSlot,
      status: 'жаңы',
      notes: notes.trim(),
      createdAt: new Date().toISOString()
    };

    onBookingCreated(newBooking);
    setCreatedId(bookingId);
    setIsSuccess(true);
    
    // Clear details
    setPatientName('');
    setPatientPhone('+996');
    setNotes('');
    if (clearPreSelection) {
      clearPreSelection();
    }
  };

  const handleResetSuccess = () => {
    setIsSuccess(false);
    setCreatedId('');
  };

  return (
    <div id="booking-section" className="scroll-mt-24 max-w-4xl mx-auto bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-2xl relative">
      {/* Visual Accent top ribbon */}
      <div className="h-2 bg-gradient-to-r from-teal-400 via-teal-500 to-cyan-600" />
      
      {isSuccess ? (
        <div className="p-8 md:p-12 text-center space-y-6">
          <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500 mx-auto border border-emerald-100 shadow-inner animate-bounce">
            <CheckCircle className="w-12 h-12" />
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-extrabold text-slate-800">Кабыл алынды! Онлайн жазылуу ийгиликтүү өттү</h3>
            <p className="text-slate-500 text-sm max-w-md mx-auto leading-relaxed">
              Жазганыңыз үчүн рахмат! Клиниканын администратору 5–10 мүнөттүн ичинде телефон аркылуу Сиз менен байланышып, кабыл алууну бышыктайт.
            </p>
          </div>

          {/* Ticket styling */}
          <div className="max-w-md mx-auto bg-slate-50/70 rounded-2xl border-2 border-dashed border-slate-200 p-6 text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 py-1 px-3 bg-teal-500 text-white text-[10px] font-bold uppercase rounded-bl-xl tracking-wider flex items-center gap-1">
              <TicketCheck className="w-3.5 h-3.5" /> Жаңы талон
            </div>
            
            <div className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-3">Сиздин Кабыл алуу талонуңуз:</div>
            
            <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-slate-700">
              <div>
                <span className="text-slate-400 block font-medium">Берилген номер:</span>
                <span className="text-sm font-extrabold text-teal-600 font-mono">{createdId}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-medium">Кызмат көрсөтүү:</span>
                <span className="truncate block font-bold text-slate-800">{activeService?.name}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-medium">Кабыл алуу убактысы:</span>
                <span className="text-slate-800">{selectedDate} / саат {selectedTimeSlot}</span>
              </div>
              <div>
                <span className="text-slate-400 block font-medium">Дарыгер:</span>
                <span className="text-slate-800 font-bold">{activeDentist?.fullName}</span>
              </div>
            </div>

            <div className="border-t border-slate-200 border-dashed pt-3 mt-4 flex items-center justify-between text-xs font-bold text-slate-800">
              <span>Болжолдуу баасы:</span>
              <span className="text-teal-600 text-sm font-black">{activeService?.priceKyrgyzSoms.toLocaleString()} KGS</span>
            </div>
          </div>

          <div className="pt-4">
            <button
              onClick={handleResetSuccess}
              className="px-6 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:text-teal-600 hover:border-teal-500 font-bold transition-colors cursor-pointer text-sm"
            >
              Башка убакытка дагы жазылуу
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="p-6 md:p-10 space-y-8" id="booking-form-element">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight flex items-baseline gap-1.5 justify-center sm:justify-start">
              <span>Онлайн жазылуу тизмеси</span>
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
            </h2>
            <p className="text-slate-500 text-sm font-medium mt-1">
              Үйдөн чыкпастан каалаган дарыгерге жана ыңгайлуу убакытка түз жазылыңыз. Консультация – бекер!
            </p>
          </div>

          {/* Form Step Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              {/* Category Selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">1. Кызмат категориясын тандаңыз</label>
                <div className="flex flex-wrap gap-1.5">
                  {categories.map(cat => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        setSelectedCategory(cat.id);
                        const firstSrvInCat = DENTAL_SERVICES.find(s => s.category === cat.id);
                        if (firstSrvInCat) {
                          setSelectedServiceId(firstSrvInCat.id);
                        }
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                        selectedCategory === cat.id
                          ? 'bg-teal-500 text-white border-teal-500 shadow-md shadow-teal-500/10'
                          : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Specific Service Drops */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block" htmlFor="service-select">Кызматты тандаңыз</label>
                <select
                  id="service-select"
                  value={selectedServiceId}
                  onChange={(e) => setSelectedServiceId(e.target.value)}
                  className="w-full h-11 px-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white text-slate-800 text-sm font-bold focus:ring-2 focus:ring-teal-500 outline-none transition-colors"
                >
                  {servicesInCategory.length > 0 ? (
                    servicesInCategory.map(srv => (
                      <option key={srv.id} value={srv.id}>
                        {srv.name} (— {srv.priceKyrgyzSoms.toLocaleString()} сом)
                      </option>
                    ))
                  ) : (
                    DENTAL_SERVICES.map(srv => (
                      <option key={srv.id} value={srv.id}>
                        [{srv.category.toUpperCase()}] {srv.name} (— {srv.priceKyrgyzSoms.toLocaleString()} сом)
                      </option>
                    ))
                  )}
                </select>
                
                {/* Micro description of active service */}
                {activeService && (
                  <div className="bg-teal-50/50 rounded-xl p-3 text-xs text-teal-800 border border-teal-100 flex gap-2">
                    <Smile className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                    <span>{activeService.description}</span>
                  </div>
                )}
              </div>

              {/* Dentist Select */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block" htmlFor="dentist-select">2. Стоматолог дарыгерди тандаңыз</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {CLINIC_DENTISTS.map(dentist => {
                    const isSelected = selectedDentistId === dentist.id;
                    return (
                      <div
                        key={dentist.id}
                        onClick={() => setSelectedDentistId(dentist.id)}
                        className={`p-3 rounded-xl border-2 cursor-pointer transition-all flex items-center gap-2.5 ${
                          isSelected 
                            ? 'border-teal-500 bg-teal-50/20 shadow-sm' 
                            : 'border-slate-100 hover:border-slate-200'
                        }`}
                      >
                        <img
                          src={dentist.avatarUrl}
                          alt={dentist.fullName}
                          className="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="text-xs font-extrabold text-slate-800 truncate">{dentist.fullName}</div>
                          <div className="text-[10px] text-slate-500 leading-tight whitespace-normal break-words">{dentist.specialization}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Patient-facing notification for female-only appointments */}
                {selectedDentistId === 'd-4' && (
                  <div className="mt-3 p-3 bg-rose-50 border border-rose-100 rounded-xl text-[11px] text-rose-800 font-bold flex items-start gap-2.5 animate-pulse">
                    <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0 mt-1" />
                    <span>Эскертүү: Нургиза Орозмамат кызы аялдарды гана дарылайт жана кабыл алат (только аялдарды көрөт).</span>
                  </div>
                )}
              </div>
            </div>

            {/* Date, Time Slots and Patient info */}
            <div className="bg-slate-50/40 rounded-2xl border border-slate-100 p-5 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                {/* Date Picker */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block" htmlFor="date-input">3. Күндү тандаңыз</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 w-4 h-4 text-slate-400 pointer-events-none" />
                    <input
                      id="date-input"
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full h-10 pl-9 pr-2 rounded-xl border border-slate-200 bg-white text-slate-800 text-xs font-bold focus:ring-2 focus:ring-teal-500 outline-none"
                      required
                    />
                  </div>
                </div>

                {/* Time Slots Selector */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block" htmlFor="time-select">Саатты тандаңыз</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-3 w-4 h-4 text-slate-400 pointer-events-none" />
                    <select
                      id="time-select"
                      value={selectedTimeSlot}
                      onChange={(e) => setSelectedTimeSlot(e.target.value)}
                      className="w-full h-10 pl-9 pr-3 rounded-xl border border-slate-200 bg-white text-slate-850 text-xs font-bold focus:ring-2 focus:ring-teal-500 outline-none"
                    >
                      {activeDentist?.timeSlots.map(slot => (
                        <option key={slot} value={slot}>{slot}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Patient Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block" htmlFor="patient-name">4. Аты-жөнүңүз (ФИО)</label>
                <div className="relative">
                  <User className="absolute left-3 top-3.5 w-4.5 h-4.5 text-slate-400 pointer-events-none" />
                  <input
                    id="patient-name"
                    type="text"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    placeholder="Мисалы: Айбек Назаров"
                    className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm font-semibold focus:ring-2 focus:ring-teal-500 outline-none"
                    required
                  />
                </div>
              </div>

              {/* Patient Phone */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block" htmlFor="patient-phone">Кайтарым заманбап байланыш номери</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3.5 w-4.5 h-4.5 text-slate-400 pointer-events-none" />
                  <input
                    id="patient-phone"
                    type="tel"
                    value={patientPhone}
                    onChange={handlePhoneChange}
                    placeholder="+996 (777) 50-50-50"
                    className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-200 bg-white text-slate-800 text-sm font-semibold focus:ring-2 focus:ring-teal-500 outline-none font-mono"
                    required
                  />
                </div>
              </div>

              {/* Special Note */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block" htmlFor="special-notes">Дарыгерге жазуу же суранычтар (милдеттүү эмес)</label>
                <div className="relative">
                  <FileText className="absolute left-3 top-3 w-4.5 h-4.5 text-slate-400 pointer-events-none" />
                  <textarea
                    id="special-notes"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Тиштин ооруган симптомдору, кош бойлуулук, аллергия же сунуштарыңыз..."
                    className="w-full h-16 pl-10 pr-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-800 text-xs font-medium focus:ring-2 focus:ring-teal-500 outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Combined Pricing details and Send CTA Button */}
          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-center sm:text-left">
              <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider">Жалпы суммасы:</span>
              <div className="flex items-center justify-center sm:justify-start gap-1.5">
                <span className="text-2xl font-black text-teal-600">
                  {activeService ? activeService.priceKyrgyzSoms.toLocaleString() : '0'} сом
                </span>
                <span className="inline-block px-2 py-0.5 rounded bg-amber-50 border border-amber-100 text-amber-800 text-[10px] font-bold">
                  Консультация 0 сом
                </span>
              </div>
              <span className="text-[10px] text-slate-500 font-medium">Кийинки процедуралардын баасы калыбына жараша</span>
            </div>

            <button
              type="submit"
              id="booking-submit-btn"
              className="w-full sm:w-auto px-10 py-3.5 rounded-2xl text-base font-extrabold bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white shadow-lg shadow-teal-500/20 active:scale-95 transition-all text-center cursor-pointer"
            >
              Онлайн кабыл алууга жазылуу
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
