import React, { useState } from 'react';
import { 
  Eye, 
  ShieldCheck, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink, 
  CheckCircle2, 
  Cpu, 
  Activity, 
  Download, 
  Sparkles, 
  Send,
  Radio,
  FileCode2,
  Server,
  Zap,
  Flame,
  ArrowUpRight
} from 'lucide-react';
import { BelarusPlateFlag } from './BelarusPlateFlag';

interface FooterProps {
  onOpenDownload?: () => void;
  onOpenSimulator?: () => void;
  onOpenCalculator?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenDownload,
  onOpenSimulator,
  onOpenCalculator
}) => {
  const [emailInput, setEmailInput] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [activeRegion, setActiveRegion] = useState<string>('7');

  const regions = [
    { code: '7', name: 'г. Минск', azsCount: '94 АЗС' },
    { code: '5', name: 'Минская обл.', azsCount: '112 АЗС' },
    { code: '3', name: 'Гомель (ЦОД)', azsCount: '86 АЗС' },
    { code: '1', name: 'Брестская обл.', azsCount: '78 АЗС' },
    { code: '2', name: 'Витебская обл.', azsCount: '72 АЗС' },
    { code: '4', name: 'Гродненская обл.', azsCount: '69 АЗС' },
    { code: '6', name: 'Могилевская обл.', azsCount: '64 АЗС' },
  ];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setIsSubscribed(true);
      setTimeout(() => setIsSubscribed(false), 4000);
      setEmailInput('');
    }
  };

  return (
    <footer className="bg-[#0f1712] text-gray-300 pt-16 pb-12 relative overflow-hidden border-t border-[#006838]/30">
      {/* Background ambient glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#006838]/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#7fba27]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        
        {/* TOP INTERACTIVE LIVE TELEMETRY RIBBON */}
        <div className="bg-white/5 border border-white/15 rounded-3xl p-6 backdrop-blur-md grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
          <div className="flex items-center gap-3.5">
            <div className="relative flex items-center justify-center w-12 h-12 rounded-2xl bg-[#006838] text-white shadow-lg shadow-[#006838]/30 shrink-0">
              <Activity className="w-6 h-6 text-[#7fba27]" />
              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#7fba27] rounded-full border-2 border-[#0f1712] animate-ping" />
            </div>
            <div>
              <div className="text-sm font-black text-white flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#7fba27]" />
                ЦОД «Белоруснефть»
              </div>
              <div className="text-xs text-emerald-300 font-mono font-bold">
                570+ АЗС • 1,840 ТРК
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="p-3 rounded-2xl bg-white/10 border border-white/15 text-emerald-400 shrink-0">
              <Cpu className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm font-black text-white">Инференс нейросетей</div>
              <div className="text-xs text-gray-300 font-mono font-bold">LPRNet + YOLOv11 • 12 мс</div>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="p-3 rounded-2xl bg-white/10 border border-white/15 text-amber-400 shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm font-black text-white">Anti-Driveaway Защита</div>
              <div className="text-xs text-gray-300 font-mono font-bold">Реакция отсечки 80 мс</div>
            </div>
          </div>

          <div className="flex items-center justify-start md:justify-end">
            <button
              onClick={onOpenDownload}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#006838] to-[#7fba27] text-white text-sm font-extrabold hover:brightness-110 transition-all shadow-md shadow-[#006838]/30 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Скачать релиз v2.4.2</span>
            </button>
          </div>
        </div>

        {/* MAIN BENTO GRID FOOTER */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Col 1: Platform Brand (4 cols) */}
          <div className="md:col-span-4 space-y-5">
            <div className="flex items-center gap-3.5">
              <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-[#006838] text-white shadow-md">
                <Eye className="w-7 h-7 text-[#7fba27]" />
              </div>
              <div>
                <span className="text-white font-black text-xl tracking-tight block">
                  SmartVision <span className="text-[#7fba27]">AZS</span>
                </span>
                <span className="text-xs sm:text-sm text-emerald-300 font-extrabold block">
                  РУП «ПО «Белоруснефть»
                </span>
              </div>
            </div>

            <p className="text-sm text-gray-300 leading-relaxed font-medium max-w-sm">
              Комплексный программный комплекс глубокого обучения для автоматизации АЗС Республики Беларусь. Прямая интеграция с контроллерами ТРК Топаз / Gilbarco, системой Drive-Pay и сетью ЭЗС Malanka.
            </p>

            {/* Quick Plate Demo in footer */}
            <div className="p-4 rounded-2xl bg-white/5 border border-white/15 space-y-2.5 max-w-sm">
              <div className="text-xs font-mono font-black text-gray-300 uppercase tracking-wider flex items-center justify-between">
                <span>Стандарт номерных знаков</span>
                <span className="text-[#7fba27]">СТБ 914-99</span>
              </div>
              <div className="inline-flex items-center bg-white text-gray-950 px-4 py-2 rounded-xl border border-gray-300 font-mono font-black text-lg tracking-widest shadow-sm">
                <BelarusPlateFlag plateType="standard" size="md" />
                <span>7214 MI-7</span>
              </div>
            </div>
          </div>

          {/* Col 2: Regional Coverage Navigator (3 cols) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-white font-black text-base flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#7fba27]" />
              Регионы развертывания
            </h4>
            
            <p className="text-xs sm:text-sm text-gray-300 font-medium">
              Покрытие сети из 570+ АЗС по всем 6 областям и г. Минску:
            </p>

            <div className="flex flex-wrap gap-2">
              {regions.map((reg) => (
                <button
                  key={reg.code}
                  onClick={() => setActiveRegion(reg.code)}
                  className={`text-xs font-mono px-3 py-1.5 rounded-xl border transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeRegion === reg.code
                      ? 'bg-[#006838] border-[#7fba27] text-white font-black shadow-sm'
                      : 'bg-white/5 border-white/15 text-gray-300 font-bold hover:text-white hover:bg-white/10'
                  }`}
                >
                  <span>Код {reg.code}</span>
                  <span className="text-[10px] opacity-80">({reg.name.split(' ')[0]})</span>
                </button>
              ))}
            </div>

            <div className="p-3 rounded-xl bg-black/50 border border-white/10 text-xs sm:text-sm font-mono text-emerald-300 font-bold">
              Выбран регион: <span className="font-black text-white">{regions.find(r => r.code === activeRegion)?.name}</span> • {regions.find(r => r.code === activeRegion)?.azsCount}
            </div>
          </div>

          {/* Col 3: Modules & Fast Nav (2 cols) */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-white font-black text-base">Модули ПО</h4>
            <ul className="space-y-2.5 text-sm text-gray-300 font-bold">
              <li>
                <a href="#about" className="hover:text-[#7fba27] transition-colors flex items-center gap-1">
                  <span>ANPR Сканер</span>
                </a>
              </li>
              <li>
                <a href="#zeroclick" className="hover:text-[#7fba27] transition-colors">Zero-Click Налив</a>
              </li>
              <li>
                <a href="#safety" className="hover:text-[#7fba27] transition-colors">AI Промбезопасность</a>
              </li>
              <li>
                <a href="#simulator" className="hover:text-[#7fba27] transition-colors">Smart Queue Очереди</a>
              </li>
              <li>
                <a href="#calculator" className="hover:text-[#7fba27] transition-colors">ROI Калькулятор</a>
              </li>
              <li>
                <a href="#downloads" className="hover:text-[#7fba27] transition-colors">Центр пакетов</a>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter & Direct Contacts (3 cols) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-white font-black text-base flex items-center gap-2">
              <Mail className="w-5 h-5 text-[#7fba27]" />
              Центр релизов & Поддержка
            </h4>

            <p className="text-xs sm:text-sm text-gray-300 font-medium">
              Получайте уведомления об обновлениях моделей LPRNet и патчах безопасности:
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2.5">
              <div className="relative">
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="admin@beloil.by"
                  required
                  className="w-full px-4 py-3 pr-12 rounded-2xl bg-white/5 border border-white/20 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#7fba27] focus:ring-2 focus:ring-[#7fba27]"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-2 p-2 rounded-xl bg-[#006838] text-white hover:bg-[#7fba27] transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>

              {isSubscribed && (
                <div className="text-xs text-emerald-400 flex items-center gap-1.5 font-bold animate-in fade-in">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Вы подписаны на релизы SmartVision AZS</span>
                </div>
              )}
            </form>

            <div className="space-y-2 text-xs sm:text-sm text-gray-300 font-medium pt-3 border-t border-white/10">
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#7fba27]" />
                <span>Горячая линия: 111 / +375 (232) 79-33-33</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#7fba27]" />
                <span>г. Гомель, ул. Рогачевская, 9</span>
              </div>
            </div>
          </div>

        </div>

        {/* COMPLIANCE & STANDARDS CERTIFICATION RIBBON */}
        <div className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/15 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm">
          <div className="text-white font-extrabold flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-[#7fba27]" />
            <span>Государственная сертификация & стандарты:</span>
          </div>

          <div className="flex flex-wrap items-center gap-3 font-mono text-xs sm:text-sm text-gray-200 font-bold">
            <span className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/15">СТБ 914-99 (Номера РБ)</span>
            <span className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/15">ГОСТ 12.1.004-91 (Пожбезопасность)</span>
            <span className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/15">Astra Linux SE 1.7</span>
            <span className="px-3 py-1.5 rounded-lg bg-white/10 border border-white/15">БелГИСС №1842-BY</span>
          </div>
        </div>

        {/* BOTTOM COPYRIGHT & TECHNICAL BAR */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400 font-medium">
          <div>
            © {new Date().getFullYear()} РУП «Производственное объединение «Белоруснефть». Интеллектуальная собственность защищена законодательством Республики Беларусь.
          </div>

          <div className="flex items-center gap-4 text-gray-300 font-mono text-xs">
            <span>Build: 2.4.2-LTS-prod</span>
            <span>•</span>
            <span>Kernel: Linux 5.15-rt</span>
            <span>•</span>
            <span className="text-emerald-400 font-bold">SSL 256-bit TLS v1.3</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
