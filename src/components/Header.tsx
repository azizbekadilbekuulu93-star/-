import React, { useState } from 'react';
import { ToothIcon } from './ToothIcon'; // We'll create custom tooth icon
import { Phone, MapPin, Menu, X, Clock, HelpCircle } from 'lucide-react';
import { TWOGIS_INFO } from '../data';

interface HeaderProps {
  onNavigate: (section: string) => void;
  activeSection: string;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, activeSection }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'hero', label: 'Башкы бет' },
    { id: 'services', label: 'Кызматтар жана Баалар' },
    { id: 'estimator', label: 'Калькулятор' },
    { id: 'doctors', label: 'Дарыгерлер' },
    { id: 'bookings', label: 'Жазылууларым' },
    { id: 'socials', label: 'Байланыш жана Желелер' },
    { id: 'reviews', label: 'Пикирлер' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-teal-50 shadow-sm transition-all duration-300">
      {/* Top micro bar for info */}
      <div className="bg-gradient-to-r from-teal-800 to-cyan-900 text-white py-1 px-4 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-1.5 sm:gap-0">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-teal-300" />
              <span>{TWOGIS_INFO.workingHours}</span>
            </span>
            <span className="hidden md:flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-teal-300" />
              <span className="truncate max-w-sm">{TWOGIS_INFO.address.split('/')[0]}</span>
            </span>
          </div>
          <div className="flex items-center gap-3 font-semibold">
            <span className="text-teal-200">Ишенимдүү телефон:</span>
            <a href={`tel:${TWOGIS_INFO.phones[0]}`} className="hover:text-teal-200 transition-colors">
              {TWOGIS_INFO.phones[0]}
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div 
            onClick={() => handleNavClick('hero')} 
            className="flex items-center gap-2.5 cursor-pointer group select-none"
            id="brand-logo-container"
          >
            <div className="w-10 h-10 rounded-xl bg-teal-500 flex items-center justify-center text-white shadow-md shadow-teal-500/20 group-hover:scale-105 transition-transform">
              {/* Stylish vector representation */}
              <ToothIcon className="w-6 h-6 fill-white" />
            </div>
            <div>
              <div className="font-extrabold text-xl tracking-tight text-slate-800 flex items-baseline">
                <span>DENT</span>
                <span className="text-teal-600">HOUSE</span>
              </div>
              <p className="text-[10px] tracking-widest text-slate-400 font-medium uppercase">Заманбап Стоматология</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  id={`nav-item-${item.id}`}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-teal-500/10 text-teal-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Call Action Button */}
          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={() => handleNavClick('booking-section')}
              id="header-cta-booking"
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-teal-600 hover:bg-teal-700 text-white transition-all shadow-md shadow-teal-600/10 hover:shadow-teal-600/20 active:scale-95 cursor-pointer"
            >
              Онлайн жазылуу
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Багыттоо менюсу"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-100 transition-all duration-300">
          <div className="px-3 pt-2 pb-4 space-y-1 sm:px-4">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  id={`mobile-nav-${item.id}`}
                  className={`w-full text-left px-4 py-2.5 rounded-lg text-base font-semibold transition-all ${
                    isActive
                      ? 'bg-teal-500/10 text-teal-700'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-4 border-t border-slate-100 mt-2 flex flex-col gap-2">
              <button
                onClick={() => handleNavClick('booking-section')}
                id="mobile-header-booking"
                className="w-full py-3 text-center font-bold text-white bg-teal-600 hover:bg-teal-700 rounded-xl transition-all"
              >
                Азыр онлайн жазылуу
              </button>
              <div className="flex justify-around py-2 text-xs text-slate-500">
                <a href={`tel:${TWOGIS_INFO.phones[0]}`} className="flex items-center gap-1 hover:text-teal-600 transition-all">
                  <Phone className="w-3.5 h-3.5" /> чалуу
                </a>
                <span className="text-slate-300">|</span>
                <a href={TWOGIS_INFO.link2gis} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-teal-600 transition-all">
                  <MapPin className="w-3.5 h-3.5" /> 2ГИС Багыт
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
