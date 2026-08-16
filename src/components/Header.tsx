import React, { useState, useEffect } from 'react';
import { 
  Eye, 
  Download, 
  Activity, 
  Menu, 
  X, 
  Zap, 
  ShieldCheck, 
  Calculator, 
  Cpu, 
  Layers,
  ChevronRight
} from 'lucide-react';

interface HeaderProps {
  onOpenDownload: () => void;
  onOpenSimulator: () => void;
  onOpenPilotModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenDownload,
  onOpenSimulator,
  onOpenPilotModal,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Возможности', href: '#features', icon: Cpu },
    { name: 'Live Демо', href: '#simulator', icon: Activity },
    { name: 'Zero-Click', href: '#zeroclick', icon: Zap },
    { name: 'Безопасность', href: '#safety', icon: ShieldCheck },
    { name: 'Калькулятор ROI', href: '#calculator', icon: Calculator },
    { name: 'Архитектура', href: '#architecture', icon: Layers },
    { name: 'Загрузки', href: '#downloads', icon: Download },
  ];

  return (
    <header 
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-md py-3' 
          : 'bg-white/90 backdrop-blur-md border-b border-gray-200/80 py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          
          {/* Logo & Brand Identity */}
          <a href="#" className="flex items-center gap-3 group focus:outline-none shrink-0">
            {/* Belorusneft Brand Emblem */}
            <div className="relative flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-[#006838] text-white font-black text-sm sm:text-base shadow-sm group-hover:scale-105 transition-transform shrink-0">
              BN
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7fba27] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#7fba27] border-2 border-white"></span>
              </span>
            </div>

            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-2">
                <span className="text-[#006838] font-black tracking-tight text-lg sm:text-xl md:text-2xl whitespace-nowrap">
                  SmartVision <span className="text-[#7fba27]">AZS</span>
                </span>
                <span className="hidden sm:inline-block text-[11px] uppercase font-black px-2.5 py-0.5 rounded-lg bg-emerald-100 text-[#006838] border border-emerald-300/80 whitespace-nowrap">
                  v2.4 LTS
                </span>
              </div>
              <span className="text-xs uppercase tracking-wider text-gray-600 font-bold whitespace-nowrap">
                Компьютерное зрение • Белоруснефть
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-6 2xl:gap-8">
            {navLinks.slice(0, 6).map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-bold text-gray-700 hover:text-[#006838] transition-colors whitespace-nowrap py-1 relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#006838] transition-all duration-200 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button
              id="btn-nav-simulator"
              onClick={onOpenSimulator}
              className="flex items-center gap-2 text-xs sm:text-sm font-black px-4 py-2.5 rounded-full bg-emerald-50 hover:bg-emerald-100 text-[#006838] border-2 border-emerald-300 transition-all whitespace-nowrap cursor-pointer shadow-xs"
            >
              <Activity className="w-4 h-4 text-[#006838] animate-pulse" />
              <span>Live AI Демо</span>
            </button>

            <button
              id="btn-nav-download"
              onClick={onOpenDownload}
              className="flex items-center gap-2 text-xs sm:text-sm font-black px-5 py-2.5 rounded-full bg-[#006838] hover:bg-[#00522c] text-white shadow-md transition-all whitespace-nowrap cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Download className="w-4 h-4 text-[#FFC600]" />
              <span>Скачать ПО v2.4</span>
            </button>
          </div>

          {/* Mobile and Tablet Menu Controls */}
          <div className="xl:hidden flex items-center gap-2.5">
            <button
              id="btn-mobile-download-quick"
              onClick={onOpenDownload}
              className="sm:hidden flex items-center gap-1.5 text-xs font-black px-3.5 py-2 rounded-full bg-[#006838] text-white shadow-sm"
            >
              <Download className="w-3.5 h-3.5 text-[#FFC600]" />
              <span>Скачать</span>
            </button>
            
            <button
              id="btn-mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-2xl bg-gray-100 text-gray-800 hover:bg-gray-200 hover:text-black border border-gray-200 cursor-pointer transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile / Tablet Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-gray-200 shadow-xl animate-in slide-in-from-top duration-200 mt-3">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5">
            
            {/* Grid of Navigation Links with Icons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between p-3.5 rounded-2xl bg-gray-50 hover:bg-emerald-50 hover:text-[#006838] text-gray-800 border border-gray-200/80 transition-all font-bold text-sm"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-white border border-gray-200 text-[#006838]">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span>{link.name}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </a>
                );
              })}
            </div>

            {/* Action Buttons in Mobile Menu */}
            <div className="pt-3 border-t border-gray-100 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSimulator();
                }}
                className="flex-1 flex items-center justify-center gap-2.5 py-3.5 px-4 text-sm font-black rounded-2xl bg-emerald-50 text-[#006838] border-2 border-emerald-200 hover:bg-emerald-100 transition-colors"
              >
                <Activity className="w-4 h-4 text-[#006838]" />
                <span>Live AI Демо камеры</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDownload();
                }}
                className="flex-1 flex items-center justify-center gap-2.5 py-3.5 px-4 text-sm font-black rounded-2xl bg-[#006838] text-white hover:bg-[#00522c] shadow-md transition-colors"
              >
                <Download className="w-4 h-4 text-[#FFC600]" />
                <span>Скачать дистрибутив (v2.4)</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenPilotModal();
                }}
                className="flex-1 flex items-center justify-center gap-2.5 py-3.5 px-4 text-sm font-bold rounded-2xl bg-gray-100 text-gray-800 border border-gray-200 hover:bg-gray-200 transition-colors"
              >
                <Zap className="w-4 h-4 text-[#006838]" />
                <span>Заявка на пилот</span>
              </button>
            </div>

          </div>
        </div>
      )}
    </header>
  );
};
