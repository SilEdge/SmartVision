import React, { useState } from 'react';
import { 
  Eye, 
  Download, 
  Play, 
  CheckCircle2, 
  ShieldAlert, 
  Sparkles, 
  Zap, 
  Fuel, 
  Cpu, 
  TrendingUp, 
  Camera, 
  Clock, 
  ChevronRight,
  Layers,
  Flame,
  Car,
  Check,
  ShieldCheck,
  BarChart3
} from 'lucide-react';
import { BELORUSNEFT_NETWORK_STATS } from '../data/mockData';
import { BelarusPlateFlag } from './BelarusPlateFlag';

interface HeroProps {
  onOpenDownload: () => void;
  onOpenSimulator: () => void;
  onOpenCalculator: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenDownload,
  onOpenSimulator,
  onOpenCalculator,
}) => {
  const [activeHeroTab, setActiveHeroTab] = useState<'anpr' | 'zeroclick' | 'safety'>('anpr');
  const [activePlateIndex, setActivePlateIndex] = useState(0);

  const samplePlates = [
    { plate: '7214 MI-7', model: 'Geely Atlas Pro (2023)', region: 'г. Минск (Регион 7)', fuel: 'АИ-95-К5', status: 'Drive-Pay Активен' },
    { plate: '4512 AB-3', model: 'BelGee X50 (2024)', region: 'Брестская обл. (Регион 3)', fuel: 'ДТ Евро-5', status: 'Drive-Pay Активен' },
    { plate: 'E 001 AA-7', model: 'Voyah Free EV (2024)', region: 'Электромобиль Malanka', fuel: 'CCS2 150кВт', status: 'Malanka Pay ✓', isElectro: true },
    { plate: 'TAX 1892-7', model: 'VW Polo (Такси)', region: 'Коммерческий парк РБ', fuel: 'АИ-92-К5', status: 'Корп. карта' },
  ];

  const currentPlate = samplePlates[activePlateIndex];

  return (
    <section id="about" className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden bg-[#f0f4f2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        
        {/* Top Header & Title */}
        <div className="text-center max-w-4xl mx-auto space-y-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-[#1a1a1a] tracking-tight leading-[1.2]">
            Интеллектуальный модуль{' '}
            <span className="text-[#006838]">
              компьютерного зрения
            </span>{' '}
            для АЗС «Белоруснефть»
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed font-medium">
            Программный комплекс <strong className="text-[#006838] font-bold">SmartVision AZS</strong>: мгновенное распознавание белорусских автономеров (СТБ 914-99), заправка <span className="text-[#006838] font-bold">Zero-Click</span> через Drive-Pay, AI-промбезопасность и умная диспетчеризация ТРК.
          </p>

          {/* Action Buttons */}
          <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
            <button
              id="btn-hero-download"
              onClick={onOpenDownload}
              className="bg-[#006838] hover:bg-[#00522c] text-white px-8 py-4 rounded-full font-extrabold text-base shadow-md transition-all flex items-center gap-2.5 transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Download className="w-5 h-5 text-[#FFC600]" />
              <span>Скачать ПО SmartVision v2.4 LTS</span>
            </button>

            <button
              id="btn-hero-simulator"
              onClick={onOpenSimulator}
              className="bg-white hover:bg-gray-50 text-[#006838] px-7 py-4 rounded-full font-extrabold text-base border-2 border-gray-300 shadow-xs transition-all flex items-center gap-2.5 hover:border-[#006838]"
            >
              <Play className="w-5 h-5 text-[#006838] fill-current" />
              <span>Запустить Live AI Симулятор</span>
            </button>
          </div>
        </div>

        {/* ===================== THE BENTO GRID CONTAINER ===================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          
          {/* BENTO CARD 1: Large Live Feed Analysis (Belorusneft Green) */}
          <div className="lg:col-span-7 bg-[#006838] rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden shadow-lg flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-2xl bg-white/15">
                    <Camera className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-black tracking-tight">Анализ видеопотока АЗС</h2>
                    <p className="text-xs sm:text-sm text-emerald-200 font-medium">Нейросетевой контур RTSP H.265 (On-Premise)</p>
                  </div>
                </div>

                {/* Tab Pill Switcher */}
                <div className="flex items-center gap-1 bg-black/35 p-1 rounded-full text-xs font-bold">
                  <button
                    onClick={() => setActiveHeroTab('anpr')}
                    className={`px-3.5 py-1.5 rounded-full transition-all ${
                      activeHeroTab === 'anpr'
                        ? 'bg-[#7fba27] text-white shadow-sm font-black'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    1. Номер РБ
                  </button>
                  <button
                    onClick={() => setActiveHeroTab('zeroclick')}
                    className={`px-3.5 py-1.5 rounded-full transition-all ${
                      activeHeroTab === 'zeroclick'
                        ? 'bg-[#7fba27] text-white shadow-sm font-black'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    2. Zero-Click
                  </button>
                  <button
                    onClick={() => setActiveHeroTab('safety')}
                    className={`px-3.5 py-1.5 rounded-full transition-all ${
                      activeHeroTab === 'safety'
                        ? 'bg-amber-500 text-white shadow-sm font-black'
                        : 'text-white/80 hover:text-white'
                    }`}
                  >
                    3. Safety AI
                  </button>
                </div>
              </div>

              {/* Simulated Camera Window */}
              <div className="w-full min-h-[230px] bg-black/40 rounded-2xl border border-white/15 relative flex flex-col items-center justify-center overflow-hidden p-5">
                <div className="absolute inset-0 border border-[#7fba27]/40 m-3 rounded-xl pointer-events-none"></div>

                {/* Live Camera Badge */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className="bg-red-600 px-3 py-1 rounded-full text-xs font-mono font-black uppercase tracking-wider flex items-center gap-2 shadow-xs">
                    <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping"></span>
                    RTSP КАМЕРА №04 (ТРК 1–4)
                  </span>
                  <span className="text-xs font-mono text-emerald-200 hidden sm:inline font-bold">192.168.10.44:554</span>
                </div>

                {activeHeroTab === 'anpr' && (
                  <div className="z-10 text-center space-y-3.5 animate-in fade-in duration-200 mt-5">
                    <p className="text-xs text-[#7fba27] font-mono font-black tracking-widest uppercase">
                      ИНФЕРЕНС СТБ 914-99 (ЗАДЕРЖКА: 12 мс)
                    </p>
                    
                    {/* Interactive Plate Graphic */}
                    <div className={`inline-flex items-center gap-3 px-6 py-3 rounded-2xl shadow-2xl font-mono font-black text-2xl sm:text-3xl tracking-wider select-none border-2 ${
                      currentPlate.isElectro
                        ? 'bg-emerald-50 text-[#006838] border-emerald-500'
                        : 'bg-white text-gray-950 border-gray-300'
                    }`}>
                      <BelarusPlateFlag 
                        plateType={currentPlate.isElectro ? 'electric' : 'standard'} 
                        size="md" 
                      />
                      <span>{currentPlate.plate}</span>
                    </div>

                    <div className="flex items-center justify-center gap-2.5 text-sm font-bold text-emerald-100">
                      <span>{currentPlate.model}</span>
                      <span>•</span>
                      <span>{currentPlate.region}</span>
                    </div>

                    {/* Interactive Plate Switcher Pills */}
                    <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                      {samplePlates.map((p, idx) => (
                        <button
                          key={idx}
                          onClick={() => setActivePlateIndex(idx)}
                          className={`text-xs font-mono px-3 py-1.5 rounded-xl transition-all ${
                            activePlateIndex === idx
                              ? 'bg-white text-[#006838] font-black shadow-sm'
                              : 'bg-white/15 text-white hover:bg-white/25 font-bold'
                          }`}
                        >
                          {p.plate}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {activeHeroTab === 'zeroclick' && (
                  <div className="z-10 text-center space-y-3 animate-in fade-in duration-200">
                    <p className="text-xs text-[#7fba27] font-mono font-black tracking-widest uppercase">
                      DRIVE-PAY ZERO-CLICK FUELING
                    </p>
                    <div className="text-2xl sm:text-3xl font-black text-white">
                      ТРК №3 • Автоналив 45.0 л (АИ-95)
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-sm text-white bg-[#7fba27]/70 px-4 py-1.5 rounded-full border border-[#7fba27] font-bold">
                        Чек: 106.20 BYN • Без визита на кассу
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-emerald-100 font-semibold">
                      Списано 420 баллов программы «Заправка» • Чек в приложении
                    </p>
                  </div>
                )}

                {activeHeroTab === 'safety' && (
                  <div className="z-10 text-center space-y-3 animate-in fade-in duration-200">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-600 text-white text-xs font-extrabold uppercase shadow-sm">
                      <ShieldAlert className="w-4 h-4" />
                      Anti-Driveaway Защита
                    </div>
                    <div className="text-xl sm:text-2xl font-black text-white">
                      Автоматическая отсечка клапана за 80 мс
                    </div>
                    <p className="text-xs sm:text-sm text-red-100 max-w-md mx-auto font-medium">
                      Предотвращение обрыва рукава ТРК и пожароопасных ситуаций в соответствии с ГОСТ 12.1.004-91
                    </p>
                  </div>
                )}

                <div className="absolute bottom-2.5 left-4 text-xs opacity-90 font-mono text-emerald-200">
                  GPS: 53.9312° N, 27.5103° E | 30 FPS
                </div>
              </div>
            </div>

            {/* 3 Metric Chips */}
            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="bg-white/15 p-3.5 rounded-2xl backdrop-blur-xs">
                <p className="text-xs uppercase font-extrabold text-emerald-100">Тип ТС</p>
                <p className="font-extrabold text-sm sm:text-base leading-tight mt-1 truncate">{currentPlate.model.split(' ')[0]} (Легковой)</p>
              </div>
              <div className="bg-white/15 p-3.5 rounded-2xl backdrop-blur-xs">
                <p className="text-xs uppercase font-extrabold text-emerald-100">Топливо</p>
                <p className="font-extrabold text-sm sm:text-base leading-tight mt-1 truncate">{currentPlate.fuel}</p>
              </div>
              <div className="bg-[#7fba27] p-3.5 rounded-2xl text-white shadow-sm">
                <p className="text-xs font-black uppercase text-white/90">Drive-Pay</p>
                <p className="font-black text-sm sm:text-base leading-tight mt-1 truncate">{currentPlate.status}</p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN STACK */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            
            {/* BENTO CARD 2: Safety AI Monitor (White Bento Card) */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-sm border border-gray-200 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-amber-50 rounded-2xl text-[#006838] border border-emerald-200 font-black flex items-center justify-center">
                    <ShieldCheck className="w-6 h-6 text-[#006838]" />
                  </div>
                  <div>
                    <h2 className="font-black text-lg sm:text-xl text-gray-900 leading-tight">
                      Монитор промбезопасности
                    </h2>
                    <p className="text-xs sm:text-sm text-gray-600 font-semibold mt-0.5">
                      24/7 AI-контроль зоны 15м (ГОСТ 12.1.004-91)
                    </p>
                  </div>
                </div>
                <span className="text-xs font-mono font-black text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-300">
                  Активен
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3.5 bg-red-50 rounded-2xl border border-red-200 text-sm">
                  <span className="font-extrabold text-red-900 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping"></span>
                    Курение у ТРК №2
                  </span>
                  <span className="text-xs font-black uppercase text-red-800 bg-red-100 px-3 py-1 rounded-full border border-red-300">
                    КРИТИЧНО
                  </span>
                </div>

                <div className="flex items-center justify-between p-3.5 bg-amber-50/90 rounded-2xl border border-amber-300 text-sm">
                  <span className="font-bold text-amber-950">
                    Невозврат пистолета (ТРК №4)
                  </span>
                  <span className="text-xs font-black uppercase text-amber-900 bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
                    ВНИМАНИЕ
                  </span>
                </div>

                <div className="flex items-center justify-between p-3.5 bg-emerald-50 rounded-2xl border border-emerald-200 text-sm">
                  <span className="font-bold text-emerald-950">
                    СИЗ заправщика и манометры
                  </span>
                  <span className="text-xs font-black uppercase text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full">
                    НОРМА
                  </span>
                </div>
              </div>
            </div>

            {/* BENTO CARD 3: Zero-Click Automation Rate (Vibrant Lime Bento Card) */}
            <div className="bg-[#006838] rounded-3xl p-6 sm:p-7 text-white flex items-center justify-between shadow-md">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <Fuel className="w-5 h-5 text-[#FFC600]" />
                  <p className="text-xs font-black uppercase tracking-wider text-emerald-200">
                    Автоматизация Zero-Click
                  </p>
                </div>
                <h3 className="text-3xl sm:text-4xl font-black tracking-tight text-[#FFC600]">84.2%</h3>
                <p className="text-xs sm:text-sm text-emerald-100 font-bold">Бесконтактных заправок Drive-Pay</p>
              </div>

              <div className="text-right">
                <p className="text-xs sm:text-sm text-emerald-100 font-bold">Прирост скорости</p>
                <span className="inline-block text-xs font-black bg-white/20 px-3.5 py-1.5 rounded-full mt-2 border border-white/30 text-white">
                  -75% времени у кассы
                </span>
              </div>
            </div>

          </div>

          {/* LOWER BENTO ROW */}
          
          {/* BENTO CARD 4: Queue Optimization (White Bento Card) */}
          <div className="lg:col-span-4 bg-white rounded-3xl p-6 sm:p-7 shadow-sm border border-gray-200 space-y-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <BarChart3 className="w-6 h-6 text-[#006838]" />
                  <h2 className="font-black text-lg sm:text-xl text-gray-900">Диспетчеризация ТРК</h2>
                </div>
                <span className="text-xs font-black uppercase text-[#006838] bg-emerald-100 px-3 py-1 rounded-full border border-emerald-300">
                  Smart Flow
                </span>
              </div>
              
              {/* Simulated Queue Bar Chart */}
              <div className="relative h-28 w-full bg-gray-50 rounded-2xl border border-gray-200 flex items-end px-4 gap-2 pb-2">
                <div className="w-full flex flex-col items-center gap-1">
                  <div className="w-full bg-gray-300 h-12 rounded-t-md"></div>
                  <span className="text-xs font-mono font-bold text-gray-700">ТРК 1</span>
                </div>
                <div className="w-full flex flex-col items-center gap-1">
                  <div className="w-full bg-[#006838] h-20 rounded-t-md"></div>
                  <span className="text-xs font-mono font-bold text-gray-700">ТРК 2</span>
                </div>
                <div className="w-full flex flex-col items-center gap-1">
                  <div className="w-full bg-gray-300 h-14 rounded-t-md"></div>
                  <span className="text-xs font-mono font-bold text-gray-700">ТРК 3</span>
                </div>
                <div className="w-full flex flex-col items-center gap-1">
                  <div className="w-full bg-[#7fba27] h-24 rounded-t-md"></div>
                  <span className="text-xs font-mono font-bold text-gray-700">ТРК 4</span>
                </div>
                <div className="w-full flex flex-col items-center gap-1">
                  <div className="w-full bg-gray-300 h-10 rounded-t-md"></div>
                  <span className="text-xs font-mono font-bold text-gray-700">ТРК 5</span>
                </div>
                <div className="w-full flex flex-col items-center gap-1">
                  <div className="w-full bg-gray-300 h-8 rounded-t-md"></div>
                  <span className="text-xs font-mono font-bold text-gray-700">ТРК 6</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-200">
              <div className="text-center">
                <p className="text-xs text-gray-600 font-extrabold uppercase tracking-wider">Ожидание</p>
                <p className="text-2xl sm:text-3xl font-black text-[#006838]">2.8 мин</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-gray-600 font-extrabold uppercase tracking-wider">Статус потока</p>
                <p className="text-xl sm:text-2xl font-black text-[#7fba27]">ОПТИМАЛЬНО</p>
              </div>
            </div>
          </div>

          {/* BENTO CARD 5: ROI Calculator Dashboard (Dark Slate Bento Card) */}
          <div className="lg:col-span-5 bg-gray-900 rounded-3xl p-6 sm:p-7 text-white relative overflow-hidden shadow-md flex flex-col justify-between">
            <div className="space-y-4 relative z-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <TrendingUp className="w-6 h-6 text-[#7fba27]" />
                  <h2 className="text-lg sm:text-xl font-black tracking-tight">ТЭО и Окупаемость</h2>
                </div>
                <span className="text-xs font-mono text-[#7fba27] bg-white/15 px-3 py-1 rounded-full border border-white/20 font-black">
                  570+ АЗС Сети
                </span>
              </div>

              <div className="flex justify-between items-end">
                <div>
                  <p className="text-gray-300 text-xs sm:text-sm mb-1 font-bold">Доп. прокачка топлива</p>
                  <p className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                    +3 204 <span className="text-sm sm:text-base text-[#7fba27] font-bold">л / АЗС в месяц</span>
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[#7fba27] font-black text-2xl">+18.5%</p>
                  <p className="text-xs text-gray-300 font-semibold">Пропускная способность</p>
                </div>
              </div>

              <div className="h-[1px] bg-white/20 w-full"></div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-300 text-xs uppercase font-extrabold tracking-wider mb-1">
                    Экономия на 1 авто
                  </p>
                  <p className="text-xl sm:text-2xl font-black text-white">45 сек<span className="text-xs text-gray-300 ml-1 font-normal">/ чек</span></p>
                </div>
                <div>
                  <p className="text-gray-300 text-xs uppercase font-extrabold tracking-wider mb-1">
                    Срок окупаемости
                  </p>
                  <p className="text-xl sm:text-2xl font-black text-[#7fba27]">3.8 месяца</p>
                </div>
              </div>
            </div>

            <button
              onClick={onOpenCalculator}
              className="mt-4 w-full py-3.5 bg-white/15 hover:bg-white/25 border border-white/30 rounded-2xl font-black text-sm sm:text-base transition-all flex items-center justify-center gap-2.5 relative z-10 text-white"
            >
              <TrendingUp className="w-5 h-5 text-[#7fba27]" />
              <span>Открыть интерактивный калькулятор ROI</span>
            </button>
          </div>

          {/* BENTO CARD 6: Setup & Readiness (White Bento Card) */}
          <div className="lg:col-span-3 bg-white rounded-3xl p-6 sm:p-7 shadow-sm border border-gray-200 flex flex-col items-center justify-between text-center">
            <div className="space-y-2.5 pt-1">
              <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mx-auto text-[#006838] border border-emerald-200">
                <Cpu className="w-7 h-7" />
              </div>
              <h3 className="font-black text-lg text-gray-900">Интеграция с АСУ ТП</h3>
              <p className="text-xs sm:text-sm text-gray-700 font-medium leading-relaxed">
                Поддержка Топаз, Gilbarco, ПОСТМАСТЕР, Astra Linux SE 1.7 и СТБ 914-99.
              </p>
            </div>

            <div className="w-full pt-4 space-y-2 border-t border-gray-200">
              <div className="text-xs sm:text-sm flex justify-between font-extrabold">
                <span className="text-gray-700">Готовность к пилоту</span>
                <span className="text-[#006838] font-black">100% Ready</span>
              </div>
              <div className="h-2.5 w-full bg-gray-100 rounded-full overflow-hidden border border-gray-200">
                <div className="h-full bg-[#006838] w-full rounded-full"></div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

