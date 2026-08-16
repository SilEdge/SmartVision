import React, { useState, useEffect } from 'react';
import { 
  Camera, 
  Eye, 
  Layers, 
  ShieldAlert, 
  Fuel, 
  CheckCircle2, 
  AlertTriangle, 
  Volume2, 
  RefreshCw, 
  Sliders, 
  Play, 
  Square,
  Zap,
  Cpu,
  Maximize2
} from 'lucide-react';
import { CAMERA_STREAMS, SAMPLE_PLATES } from '../data/mockData';
import { CameraStream, LicensePlateSample } from '../types';
import { BelarusPlateFlag } from './BelarusPlateFlag';

export const LiveSimulator: React.FC = () => {
  const [selectedCamIndex, setSelectedCamIndex] = useState<number>(0);
  const [showBoxes, setShowBoxes] = useState<boolean>(true);
  const [showPlateOverlay, setShowPlateOverlay] = useState<boolean>(true);
  const [showSafetyZones, setShowSafetyZones] = useState<boolean>(true);
  const [activeScenario, setActiveScenario] = useState<'normal' | 'electric' | 'smoking' | 'driveaway'>('normal');
  const [isAlertActive, setIsAlertActive] = useState<boolean>(false);
  const [alertMessage, setAlertMessage] = useState<string>('');
  const [fuelCounter, setFuelCounter] = useState<number>(0);
  const [isFueling, setIsFueling] = useState<boolean>(false);
  const [eventLogs, setEventLogs] = useState<Array<{ time: string; text: string; type: 'info' | 'success' | 'alert' }>>([
    { time: '12:14:02', text: 'Система SmartVision v2.4.2 инициализирована на АЗС №43 «Белоруснефть»', type: 'info' },
    { time: '12:14:05', text: 'Связь с сервером инференса TensorRT 10.2: OK (11.4 ms)', type: 'info' },
    { time: '12:14:10', text: 'Камера CAM-01: распознан ГРЗ «7214 MI-7» (Регион 7 Минск)', type: 'success' },
    { time: '12:14:12', text: 'Профиль Drive-Pay найден. Баланс 142.50 BYN. Назначена ТРК №3', type: 'success' },
  ]);

  const currentCam = CAMERA_STREAMS[selectedCamIndex];

  // Handle Scenario Switch
  const triggerScenario = (scenario: 'normal' | 'electric' | 'smoking' | 'driveaway') => {
    setActiveScenario(scenario);
    const now = new Date().toLocaleTimeString();

    if (scenario === 'normal') {
      setSelectedCamIndex(0);
      setIsAlertActive(false);
      setAlertMessage('');
      setIsFueling(true);
      setFuelCounter(0);
      setEventLogs(prev => [
        { time: now, text: 'Сценарий «Обычный заезд Geely Atlas Pro (7214 MI-7)» запущен', type: 'info' },
        { time: now, text: 'Zero-Click: команда ТРК №3 на разблокировку налива АИ-95', type: 'success' },
        ...prev.slice(0, 8)
      ]);
    } else if (scenario === 'electric') {
      setSelectedCamIndex(3);
      setIsAlertActive(false);
      setAlertMessage('');
      setIsFueling(false);
      setEventLogs(prev => [
        { time: now, text: 'Камера CAM-04 (Malanka): распознан электрокар «E042 AA-7» (Зеленые номера)', type: 'success' },
        { time: now, text: 'ЭЗС Malanka 120kW: авторизация CCS2 через профиль Drive-Pay', type: 'info' },
        ...prev.slice(0, 8)
      ]);
    } else if (scenario === 'smoking') {
      setSelectedCamIndex(2);
      setIsAlertActive(true);
      setAlertMessage('КРИТИЧЕСКАЯ ТРЕВОГА: Обнаружено курение / открытый огонь у ТРК №2! Насосы заблокированы!');
      setIsFueling(false);
      setEventLogs(prev => [
        { time: now, text: 'ALARM: Safety AI детектировал открытое горение/сигарету у ТРК №2!', type: 'alert' },
        { time: now, text: 'Автоматическое срабатывание: перекрыты отсечные клапаны ТРК 1-4', type: 'alert' },
        { time: now, text: 'Включена локальная сирена и речевое оповещение оператора АЗС', type: 'alert' },
        ...prev.slice(0, 8)
      ]);
    } else if (scenario === 'driveaway') {
      setSelectedCamIndex(1);
      setIsAlertActive(true);
      setAlertMessage('STOP-DRIVEAWAY: Попытка начала движения автомобиля с пистолетом в баке!');
      setIsFueling(false);
      setEventLogs(prev => [
        { time: now, text: 'КРИТИЧЕСКИЙ ИНЦИДЕНТ: Движение авто при вставленном пистолете ТРК!', type: 'alert' },
        { time: now, text: 'Время реакции AI: 78 мс. Электромагнитный расцепитель заблокирован', type: 'alert' },
        { time: now, text: 'Светозвуковой сигнал водителю на колонке ТРК активирован', type: 'alert' },
        ...prev.slice(0, 8)
      ]);
    }
  };

  // Fueling simulation counter
  useEffect(() => {
    let interval: any;
    if (isFueling && fuelCounter < 45) {
      interval = setInterval(() => {
        setFuelCounter(prev => {
          if (prev >= 44.5) {
            setIsFueling(false);
            const now = new Date().toLocaleTimeString();
            setEventLogs(l => [
              { time: now, text: 'Налив 45.0 л АИ-95 завершен. Списано 106.20 BYN из Drive-Pay', type: 'success' },
              { time: now, text: 'Электронный чек отправлен в приложение «Заправка». Счастливого пути!', type: 'success' },
              ...l.slice(0, 8)
            ]);
            return 45.0;
          }
          return Number((prev + 1.8).toFixed(1));
        });
      }, 400);
    }
    return () => clearInterval(interval);
  }, [isFueling, fuelCounter]);

  return (
    <section id="simulator" className="py-16 md:py-24 bg-[#f0f4f2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#1a1a1a] tracking-tight">
            Live AI Симулятор <span className="text-[#006838]">видеопотока АЗС</span>
          </h2>

          <p className="text-gray-700 text-base sm:text-lg leading-relaxed font-medium">
            Протестируйте работу нейросетевых слоев компьютерного зрения в реальном времени. Переключайте камеры, управляйте слоями детекции и запускайте нештатные сценарии.
          </p>
        </div>

        {/* Main Bento Layout: Video Wall + Sidebar Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left Column: Simulated Video Canvas (8 cols) */}
          <div className="lg:col-span-8 space-y-4">
            
            {/* Camera Switcher Bento Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {CAMERA_STREAMS.map((cam, idx) => (
                <button
                  key={cam.id}
                  onClick={() => {
                    setSelectedCamIndex(idx);
                    if (idx === 2) {
                      triggerScenario('smoking');
                    } else if (idx === 3) {
                      triggerScenario('electric');
                    } else {
                      setIsAlertActive(false);
                    }
                  }}
                  className={`p-3.5 rounded-2xl text-left transition-all border cursor-pointer ${
                    selectedCamIndex === idx
                      ? 'bg-[#006838] border-[#006838] text-white shadow-md'
                      : 'bg-white border-gray-300 text-gray-800 hover:border-[#006838]/60 hover:bg-gray-50 shadow-xs'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-black">CAM-0{idx + 1}</span>
                    <span className={`w-2.5 h-2.5 rounded-full ${cam.status === 'warning' ? 'bg-amber-400 animate-ping' : 'bg-[#7fba27]'}`}></span>
                  </div>
                  <div className={`text-xs sm:text-sm font-black truncate mt-1 ${selectedCamIndex === idx ? 'text-white' : 'text-gray-900'}`}>
                    {cam.name.split('(')[1]?.replace(')', '') || cam.name}
                  </div>
                </button>
              ))}
            </div>

            {/* Video Viewport Bento Card */}
            <div className="relative rounded-3xl overflow-hidden bg-gray-900 border border-gray-800 shadow-2xl min-h-[380px] sm:min-h-[460px] flex flex-col justify-between p-5 select-none text-white">
              
              {/* CRT Scanline & Lens effect */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] pointer-events-none opacity-30" />

              {/* Viewport Top Bar */}
              <div className="relative z-10 flex items-center justify-between bg-black/70 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/15 text-xs sm:text-sm font-mono text-gray-200">
                <div className="flex items-center gap-2.5">
                  <span className="flex items-center gap-1.5 text-red-500 font-black">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse"></span>
                    REC
                  </span>
                  <span className="text-white font-black">{currentCam.name}</span>
                  <span className="hidden sm:inline text-gray-300">| {currentCam.location}</span>
                </div>
                <div className="flex items-center gap-3 font-bold">
                  <span className="text-[#7fba27]">{currentCam.resolution}</span>
                  <span className="text-amber-400">{currentCam.fps} FPS</span>
                </div>
              </div>

              {/* Central Simulated AI Detections & Overlays */}
              <div className="relative z-10 my-auto py-6">
                
                {/* Visual Scene Simulation */}
                <div className="relative w-full h-64 sm:h-76 border border-white/15 rounded-2xl bg-black/50 flex items-center justify-center overflow-hidden">
                  
                  {/* Safety Zones Layer */}
                  {showSafetyZones && (
                    <div className="absolute inset-x-8 inset-y-6 border-2 border-dashed border-[#7fba27]/70 bg-[#7fba27]/15 rounded-xl pointer-events-none flex items-start justify-between p-2.5">
                      <span className="text-xs font-mono text-emerald-200 bg-black/80 px-2.5 py-1 rounded-md font-black">
                        ЗОНА ВЗРЫВООПАСНОСТИ ТРК (ГОСТ РБ 15м)
                      </span>
                      <span className="text-xs font-mono text-emerald-200 bg-black/80 px-2.5 py-1 rounded-md font-black">
                        SAFETY ACTIVE
                      </span>
                    </div>
                  )}

                  {/* CAM 1: ANPR Entry */}
                  {selectedCamIndex === 0 && (
                    <div className="flex flex-col items-center space-y-4">
                      {/* Vehicle Graphic Frame */}
                      <div className="relative p-6 sm:p-7 rounded-2xl bg-[#006838]/90 border-2 border-[#7fba27] shadow-2xl max-w-sm w-full text-center space-y-3.5">
                        
                        {showBoxes && (
                          <div className="absolute -top-3 left-4 bg-[#7fba27] text-white font-mono text-xs font-black px-2.5 py-1 rounded-md shadow">
                            OBJECT: CAR (Geely) • 99.4%
                          </div>
                        )}

                        {/* License Plate Display */}
                        {showPlateOverlay && (
                          <div className="relative inline-flex items-center bg-white text-[#006838] px-5 py-2.5 rounded-xl border-2 border-white shadow-2xl font-mono font-black tracking-widest text-2xl sm:text-3xl md:text-4xl">
                            <BelarusPlateFlag plateType="standard" size="md" />
                            <span>7214 MI-7</span>
                            
                            {showBoxes && (
                              <div className="absolute -bottom-2 -right-2 bg-black text-[#7fba27] font-mono text-[10px] font-bold px-2 py-0.5 rounded border border-[#7fba27]">
                                OCR: 99.8%
                              </div>
                            )}
                          </div>
                        )}

                        <div className="text-xs sm:text-sm text-white font-semibold space-y-1">
                          <div className="text-white font-black text-sm sm:text-base">Регион 7 (г. Минск) • Серия MI</div>
                          <div className="text-emerald-100">Топливо: АИ-95 • Drive-Pay активен</div>
                        </div>

                        {/* Fueling progress bar if fueling */}
                        {isFueling && (
                          <div className="pt-2 space-y-1.5">
                            <div className="flex justify-between text-xs font-mono text-white font-bold">
                              <span>Налив АИ-95 (ТРК №3)</span>
                              <span>{fuelCounter} / 45.0 л</span>
                            </div>
                            <div className="w-full h-2.5 bg-black/50 rounded-full overflow-hidden border border-white/20">
                              <div 
                                className="h-full bg-gradient-to-r from-[#7fba27] to-amber-400 transition-all duration-300"
                                style={{ width: `${(fuelCounter / 45) * 100}%` }}
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* CAM 2: Fueling & Nozzle */}
                  {selectedCamIndex === 1 && (
                    <div className="flex flex-col items-center space-y-4">
                      <div className="relative p-6 sm:p-7 rounded-2xl bg-[#006838]/90 border-2 border-[#7fba27] shadow-xl max-w-sm w-full text-center space-y-3.5">
                        <div className="absolute -top-3 left-4 bg-[#7fba27] text-white font-mono text-xs font-black px-2.5 py-1 rounded-md">
                          ТРК №3 • ДАТЧИК ПИСТОЛЕТА
                        </div>

                        <div className="flex items-center justify-center gap-3.5 py-2">
                          <div className="p-3.5 rounded-2xl bg-white/15 border border-white/20 text-[#7fba27]">
                            <Fuel className="w-9 h-9" />
                          </div>
                          <div className="text-left text-xs sm:text-sm font-mono">
                            <div className="text-white font-black text-sm sm:text-base">Пистолет АИ-95</div>
                            <div className="text-emerald-100 font-semibold">Положение: В баке</div>
                            <div className="text-gray-200 font-semibold">Подача 42.0 л/мин</div>
                          </div>
                        </div>

                        <div className="bg-black/50 p-3 rounded-xl border border-white/15 text-xs font-mono text-emerald-200 font-bold text-left space-y-0.5">
                          <div>Геркон ТРК: ЗАМКНУТ (Налив)</div>
                          <div>Anti-Driveaway Sensor: АКТИВЕН</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* CAM 3: Hazard / Smoking */}
                  {selectedCamIndex === 2 && (
                    <div className="flex flex-col items-center space-y-4">
                      <div className="relative p-6 sm:p-7 rounded-2xl bg-red-950/95 border-2 border-red-500 shadow-2xl shadow-red-600/40 max-w-md w-full text-center space-y-3.5 animate-pulse">
                        <div className="absolute -top-3 left-4 bg-red-600 text-white font-mono text-xs font-black px-2.5 py-1 rounded-md">
                          ALARM: SMOKING HAZARD
                        </div>

                        <div className="flex items-center justify-center gap-3.5">
                          <ShieldAlert className="w-11 h-11 text-red-400 animate-bounce" />
                          <div className="text-left">
                            <div className="text-white font-black text-lg sm:text-xl">ДЕТЕКЦИЯ КУРЕНИЯ</div>
                            <div className="text-red-300 text-xs sm:text-sm font-semibold">ТРК №2 (Периметр 15м)</div>
                          </div>
                        </div>

                        <div className="p-3 rounded-xl bg-black/70 border border-red-500/70 text-xs sm:text-sm font-mono text-red-200 text-left space-y-1 font-bold">
                          <div className="flex items-center gap-2 text-red-400">
                            <AlertTriangle className="w-4 h-4" />
                            <span>Клапаны ТРК 1-4: ПЕРЕКРЫТЫ</span>
                          </div>
                          <div>Сирена АЗС: ВКЛЮЧЕНА (105 дБ)</div>
                          <div>Оповещение оператора: ОТПРАВЛЕНО</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* CAM 4: EV Malanka */}
                  {selectedCamIndex === 3 && (
                    <div className="flex flex-col items-center space-y-4">
                      <div className="relative p-6 sm:p-7 rounded-2xl bg-[#006838]/95 border-2 border-[#7fba27] shadow-2xl max-w-sm w-full text-center space-y-3.5">
                        <div className="absolute -top-3 left-4 bg-[#7fba27] text-white font-mono text-xs font-black px-2.5 py-1 rounded-md">
                          ЭЗС «MALANKA» 120 кВт
                        </div>

                        {/* EV Green Plate */}
                        <div className="relative inline-flex items-center bg-[#7fba27] text-white px-5 py-2.5 rounded-xl border-2 border-white shadow-2xl font-mono font-black tracking-widest text-2xl sm:text-3xl md:text-4xl">
                          <BelarusPlateFlag plateType="electric" size="md" />
                          <span>E042 AA-7</span>
                        </div>

                        <div className="text-xs sm:text-sm text-white font-semibold space-y-1">
                          <div className="text-white font-black text-sm sm:text-base">BYD Song Plus EV (2024)</div>
                          <div className="text-emerald-100">CCS Combo 2 • Мощность 82 кВт</div>
                          <div className="text-amber-300 font-mono font-black">Заряд: 64% (Осталось 14 мин)</div>
                        </div>
                      </div>
                    </div>
                  )}

                </div>
              </div>

              {/* Viewport Bottom HUD Alert Bar */}
              {isAlertActive && (
                <div className="relative z-10 bg-red-950/95 border-2 border-red-500 rounded-2xl p-3.5 flex items-center justify-between text-xs sm:text-sm text-white">
                  <div className="flex items-center gap-2.5">
                    <ShieldAlert className="w-6 h-6 text-red-400 shrink-0 animate-pulse" />
                    <span className="font-black">{alertMessage}</span>
                  </div>
                  <button
                    onClick={() => {
                      setIsAlertActive(false);
                      triggerScenario('normal');
                    }}
                    className="px-4 py-2 bg-red-600 hover:bg-red-500 rounded-xl text-xs sm:text-sm font-extrabold shrink-0 ml-2 shadow-sm cursor-pointer"
                  >
                    Сбросить
                  </button>
                </div>
              )}

              {/* Viewport Footer Controls */}
              <div className="relative z-10 pt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 text-xs sm:text-sm font-mono text-[#7fba27] font-bold">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1.5">
                    <Cpu className="w-4 h-4" />
                    GPU: 42%
                  </span>
                  <span>INFERENCE: 11.2 ms</span>
                  <span className="hidden sm:inline">H.265 Main10</span>
                </div>
                <div className="text-gray-300">
                  РУП «Белоруснефть» • SmartVision OS
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Scenario Triggers Bento Card (4 cols) */}
          <div className="lg:col-span-4 bg-white border border-gray-200 rounded-3xl p-6 sm:p-7 shadow-sm text-gray-900 flex flex-col justify-between">
            
            <div className="space-y-4">
              <h3 className="text-lg font-black text-gray-900 flex items-center gap-2 pb-2 border-b border-gray-100">
                <Sliders className="w-5 h-5 text-[#006838]" />
                Сценарии тестирования
              </h3>

              <div className="space-y-3">
                <button
                  onClick={() => triggerScenario('normal')}
                  className={`w-full text-left p-3.5 rounded-2xl border text-sm transition-all flex items-center justify-between cursor-pointer ${
                    activeScenario === 'normal'
                      ? 'bg-[#006838] border-[#006838] text-white font-extrabold shadow-md'
                      : 'bg-gray-50 border-gray-200 text-gray-800 hover:bg-gray-100 font-bold'
                  }`}
                >
                  <div className="space-y-1">
                    <div className={`font-black text-sm sm:text-base ${activeScenario === 'normal' ? 'text-white' : 'text-gray-900'}`}>
                      1. Заезд Geely (Стандарт)
                    </div>
                    <div className={`text-xs ${activeScenario === 'normal' ? 'text-emerald-100' : 'text-gray-600'}`}>
                      Номер 7214 MI-7, налив АИ-95
                    </div>
                  </div>
                  <Play className={`w-5 h-5 shrink-0 ${activeScenario === 'normal' ? 'text-white' : 'text-[#006838]'}`} />
                </button>

                <button
                  onClick={() => triggerScenario('electric')}
                  className={`w-full text-left p-3.5 rounded-2xl border text-sm transition-all flex items-center justify-between cursor-pointer ${
                    activeScenario === 'electric'
                      ? 'bg-[#7fba27] border-[#7fba27] text-white font-extrabold shadow-md'
                      : 'bg-gray-50 border-gray-200 text-gray-800 hover:bg-gray-100 font-bold'
                  }`}
                >
                  <div className="space-y-1">
                    <div className={`font-black text-sm sm:text-base ${activeScenario === 'electric' ? 'text-white' : 'text-gray-900'}`}>
                      2. Электрокар Malanka
                    </div>
                    <div className={`text-xs ${activeScenario === 'electric' ? 'text-white/90' : 'text-gray-600'}`}>
                      Зеленый E042 AA-7, CCS2 120 кВт
                    </div>
                  </div>
                  <Zap className={`w-5 h-5 shrink-0 ${activeScenario === 'electric' ? 'text-white' : 'text-[#7fba27]'}`} />
                </button>

                <button
                  onClick={() => triggerScenario('smoking')}
                  className={`w-full text-left p-3.5 rounded-2xl border text-sm transition-all flex items-center justify-between cursor-pointer ${
                    activeScenario === 'smoking'
                      ? 'bg-red-600 border-red-600 text-white font-extrabold shadow-md'
                      : 'bg-gray-50 border-gray-200 text-gray-800 hover:bg-red-50 font-bold'
                  }`}
                >
                  <div className="space-y-1">
                    <div className={`font-black text-sm sm:text-base ${activeScenario === 'smoking' ? 'text-white' : 'text-red-700'}`}>
                      3. ТБ: Курение у ТРК
                    </div>
                    <div className={`text-xs ${activeScenario === 'smoking' ? 'text-red-100' : 'text-gray-600'}`}>
                      Детекция огня/сигареты, стоп-клапан
                    </div>
                  </div>
                  <ShieldAlert className={`w-5 h-5 shrink-0 ${activeScenario === 'smoking' ? 'text-white' : 'text-red-600'}`} />
                </button>

                <button
                  onClick={() => triggerScenario('driveaway')}
                  className={`w-full text-left p-3.5 rounded-2xl border text-sm transition-all flex items-center justify-between cursor-pointer ${
                    activeScenario === 'driveaway'
                      ? 'bg-amber-600 border-amber-600 text-white font-extrabold shadow-md'
                      : 'bg-gray-50 border-gray-200 text-gray-800 hover:bg-amber-50 font-bold'
                  }`}
                >
                  <div className="space-y-1">
                    <div className={`font-black text-sm sm:text-base ${activeScenario === 'driveaway' ? 'text-white' : 'text-amber-800'}`}>
                      4. Обрыв рукава (Driveaway)
                    </div>
                    <div className={`text-xs ${activeScenario === 'driveaway' ? 'text-amber-100' : 'text-gray-600'}`}>
                      Движение с пистолетом в баке (80 мс)
                    </div>
                  </div>
                  <AlertTriangle className={`w-5 h-5 shrink-0 ${activeScenario === 'driveaway' ? 'text-white' : 'text-amber-600'}`} />
                </button>
              </div>
            </div>

            {/* Layer Toggles at bottom */}
            <div className="pt-4 border-t border-gray-100 space-y-3 mt-4">
              <div className="text-sm font-black text-gray-800 flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#006838]" />
                Слои визуализации AI
              </div>
              
              <div className="grid grid-cols-2 gap-2.5 text-xs sm:text-sm">
                <label className="flex items-center gap-2 p-2.5 rounded-xl bg-gray-50 border border-gray-200 cursor-pointer text-gray-800 hover:bg-gray-100 font-bold">
                  <input
                    type="checkbox"
                    checked={showBoxes}
                    onChange={(e) => setShowBoxes(e.target.checked)}
                    className="rounded accent-[#006838] w-4 h-4"
                  />
                  <span>Bounding Boxes</span>
                </label>

                <label className="flex items-center gap-2 p-2.5 rounded-xl bg-gray-50 border border-gray-200 cursor-pointer text-gray-800 hover:bg-gray-100 font-bold">
                  <input
                    type="checkbox"
                    checked={showPlateOverlay}
                    onChange={(e) => setShowPlateOverlay(e.target.checked)}
                    className="rounded accent-[#006838] w-4 h-4"
                  />
                  <span>OCR Плашка</span>
                </label>

                <label className="col-span-2 flex items-center gap-2 p-2.5 rounded-xl bg-gray-50 border border-gray-200 cursor-pointer text-gray-800 hover:bg-gray-100 font-bold">
                  <input
                    type="checkbox"
                    checked={showSafetyZones}
                    onChange={(e) => setShowSafetyZones(e.target.checked)}
                    className="rounded accent-[#006838] w-4 h-4"
                  />
                  <span>Зона безопасности ГОСТ (15м)</span>
                </label>
              </div>
            </div>

          </div>

        </div>

        {/* Bottom Full-Width Server Log Terminal */}
        <div className="w-full bg-gray-900 border border-gray-800 rounded-3xl p-6 space-y-3 font-mono text-xs sm:text-sm shadow-md text-gray-200">
          <div className="flex items-center justify-between text-gray-300 border-b border-gray-800 pb-3">
            <span className="text-sm sm:text-base font-black text-[#7fba27] flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#7fba27] animate-ping"></span>
              ЖУРНАЛ СОБЫТИЙ СЕРВЕРА
            </span>
            <span className="text-xs text-gray-400 font-mono font-bold">Real-time Stream</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1">
            {eventLogs.slice(0, 6).map((log, i) => (
              <div 
                key={i} 
                className={`text-xs sm:text-sm leading-snug p-3 rounded-xl flex items-start gap-2.5 font-medium ${
                  log.type === 'alert' 
                    ? 'bg-red-950/80 text-red-200 border border-red-800/60 font-bold' 
                    : log.type === 'success' 
                    ? 'bg-[#006838]/50 text-emerald-100 border border-[#006838]/40' 
                    : 'bg-black/50 text-gray-200 border border-gray-800'
                }`}
              >
                <span className="text-gray-400 shrink-0 font-mono font-bold">[{log.time}]</span>
                <span className="break-words">{log.text}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
