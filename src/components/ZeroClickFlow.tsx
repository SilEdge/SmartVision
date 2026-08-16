import React, { useState } from 'react';
import { 
  Fuel, 
  Car, 
  CreditCard, 
  Smartphone, 
  CheckCircle2, 
  Clock, 
  Zap, 
  ArrowRight, 
  Play, 
  ShieldCheck,
  ChevronRight,
  TrendingDown
} from 'lucide-react';

export const ZeroClickFlow: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps = [
    {
      stepNumber: '01',
      title: 'Подъезд к колонке ТРК',
      timing: '0-2 сек',
      description: 'Автомобиль въезжает в створ колонки. Камера RTSP высокого разрешения считывает белорусский госномер под любым углом и при любой погоде.',
      telemetry: 'ANPR: 7214 MI-7 (99.8%) • ТРК №3 занята',
      details: 'Нейросеть YOLOv11 + LPRNet за 12 мс фиксирует номерной знак и определяет позиционирование автомобиля у наливного островка.',
    },
    {
      stepNumber: '02',
      title: 'Мгновенный поиск в «Drive-Pay»',
      timing: '2-3 сек',
      description: 'SmartVision Server запрашивает профиль клиента в базе Белоруснефть, проверяет привязанную карту лояльности «Заправка» и баланс.',
      telemetry: 'Drive-Pay ID #884192 • Баланс: 142.50 BYN • Скидка 3%',
      details: 'Применяются накопленные баллы лояльности и персональные скидки сети «Белоруснефть». Водителю не нужно открывать смартфон.',
    },
    {
      stepNumber: '03',
      title: 'Съем пистолета & Детекция лючка',
      timing: '3-10 сек',
      description: 'Водитель или заправщик снимает пистолет нужного топлива (АИ-95). Камера подтверждает факт вставки пистолета в топливный бак.',
      telemetry: 'Sensor: Nozzle_AI95_Unlatched • Tank_Position: Verified',
      details: 'Safety AI исключает ошибочный налив и подтверждает готовность ТРК к безопасной подаче топлива.',
    },
    {
      stepNumber: '04',
      title: 'Автоматическая команда ТРК на налив',
      timing: '10-40 сек',
      description: 'SmartVision отправляет зашифрованную команду на контроллер ТРК (протокол Топаз/Gilbarco). Насос включается автоматически.',
      telemetry: 'TRK Command: START_PUMP_LITERS(45.0) • Скорость: 40 л/мин',
      details: 'Полная автономность: кассир в торговом зале не отвлекается на ручной запуск колонки, исключая очереди у касс.',
    },
    {
      stepNumber: '05',
      title: 'Возврат пистолета & Автосписание',
      timing: 'Финал',
      description: 'После завершения налива пистолет возвращается в гнездо ТРК. Drive-Pay автоматически списывает сумму, фискальный чек отправляется в приложение «Заправка».',
      telemetry: 'Фискальный чек №54921 • Списано: 106.20 BYN • Завершено',
      details: 'Водитель сразу садится в авто и уезжает. Общее время на АЗС сокращается на 70%!',
    }
  ];

  return (
    <section id="zeroclick" className="py-16 md:py-24 bg-[#f0f4f2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
            Заправка без кассы, <span className="text-[#006838]">очередей и смартфона</span>
          </h2>

          <p className="text-gray-600 text-base sm:text-lg">
            Уникальная интеграция компьютерного зрения с мобильным сервисом <strong className="text-gray-900">«Drive-Pay»</strong> и программой лояльности РУП «ПО «Белоруснефть».
          </p>
        </div>

        {/* Time Comparison Bento Box */}
        <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            
            {/* Classic flow */}
            <div className="p-5 rounded-2xl bg-red-50/70 border border-red-200 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-gray-500 font-bold">
                  <span>ОБЫЧНАЯ ЗАПРАВКА (БЕЗ AI)</span>
                  <span className="text-red-600 font-bold">~ 3.5 - 5 минут</span>
                </div>
                <div className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  Заезд ➔ Выход из авто ➔ Поход в здание АЗС ➔ Очередь на кассе ➔ Оплата наличными/картой ➔ Возврат к авто ➔ Налив ➔ Выезд.
                </div>
              </div>
              <div className="w-full bg-red-200 h-2.5 rounded-full overflow-hidden">
                <div className="bg-red-500 h-full w-full"></div>
              </div>
            </div>

            {/* SmartVision Zero-Click */}
            <div className="p-5 rounded-2xl bg-[#006838] text-white space-y-3 flex flex-col justify-between shadow-md">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#7fba27] font-bold">SMARTVISION ZERO-CLICK AZS</span>
                  <span className="text-[#FFC600] font-black text-sm">~ 45 - 60 секунд (-75%)</span>
                </div>
                <div className="text-xs sm:text-sm text-white/90 font-medium leading-relaxed">
                  Заезд ➔ Камера считывает номер ➔ Вставка пистолета ➔ Автоналив ➔ Автосписание по Drive-Pay ➔ Выезд.
                </div>
              </div>
              <div className="w-full bg-white/20 h-2.5 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-[#7fba27] to-[#FFC600] h-full w-1/4 rounded-full"></div>
              </div>
            </div>

          </div>
        </div>

        {/* Step-by-Step Interactive Bento Workflow */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Steps List (5 cols) */}
          <div className="lg:col-span-5 space-y-3">
            {steps.map((step, idx) => (
              <button
                key={step.stepNumber}
                onClick={() => setActiveStep(idx)}
                className={`w-full text-left p-4 rounded-3xl border transition-all flex items-start gap-4 ${
                  activeStep === idx
                    ? 'bg-[#006838] border-[#006838] text-white shadow-md'
                    : 'bg-white border-gray-200 text-gray-700 hover:border-[#006838]/40 hover:bg-gray-50 shadow-xs'
                }`}
              >
                <div className={`text-sm font-mono font-black p-2.5 rounded-2xl border shrink-0 ${
                  activeStep === idx
                    ? 'bg-white text-[#006838] border-white'
                    : 'bg-gray-100 text-gray-700 border-gray-200'
                }`}>
                  {step.stepNumber}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className={`text-sm sm:text-base font-bold ${activeStep === idx ? 'text-white' : 'text-gray-900'}`}>
                      {step.title}
                    </h4>
                    <span className={`text-[11px] font-mono font-bold ${activeStep === idx ? 'text-[#FFC600]' : 'text-amber-600'}`}>
                      {step.timing}
                    </span>
                  </div>
                  <p className={`text-xs line-clamp-2 leading-relaxed ${activeStep === idx ? 'text-emerald-100' : 'text-gray-500'}`}>
                    {step.description}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Active Step Visual Showcase Canvas (7 cols) */}
          <div className="lg:col-span-7 bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
            
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-xl bg-[#006838] text-white text-xs font-mono font-bold">
                  ЭТАП {steps[activeStep].stepNumber} ИЗ 05
                </span>
                <span className="text-xs font-mono font-bold text-[#006838]">
                  Время: {steps[activeStep].timing}
                </span>
              </div>

              <span className="text-xs text-amber-700 font-bold flex items-center gap-1 bg-amber-50 px-2.5 py-1 rounded-xl border border-amber-200">
                <Zap className="w-3.5 h-3.5 text-amber-500" />
                Drive-Pay Protocol v2
              </span>
            </div>

            <div className="space-y-3">
              <h3 className="text-2xl font-black text-gray-900">
                {steps[activeStep].title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {steps[activeStep].description}
              </p>
              <div className="text-[#006838] text-xs font-medium bg-emerald-50 p-4 rounded-2xl border border-emerald-200 leading-relaxed">
                {steps[activeStep].details}
              </div>
            </div>

            {/* Simulated Telemetry Card */}
            <div className="bg-gray-900 rounded-2xl p-4 border border-gray-800 space-y-2 text-gray-300">
              <div className="flex items-center justify-between text-[11px] font-mono text-gray-400">
                <span>ТЕЛЕМЕТРИЯ ШЛЮЗА ТРК ТОПАЗ / ПОСТМАСТЕР</span>
                <span className="text-[#7fba27] flex items-center gap-1 font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#7fba27] animate-ping"></span>
                  ONLINE
                </span>
              </div>
              <div className="text-xs font-mono text-[#7fba27] bg-black/60 p-3 rounded-xl border border-gray-800">
                {`> ${steps[activeStep].telemetry}`}
              </div>
            </div>

            {/* Stepper Navigation */}
            <div className="flex items-center justify-between pt-2">
              <button
                disabled={activeStep === 0}
                onClick={() => setActiveStep(prev => Math.max(0, prev - 1))}
                className="px-4 py-2.5 rounded-2xl bg-gray-100 text-gray-700 hover:bg-gray-200 disabled:opacity-40 text-xs font-bold transition-all"
              >
                Назад
              </button>

              <button
                disabled={activeStep === steps.length - 1}
                onClick={() => setActiveStep(prev => Math.min(steps.length - 1, prev + 1))}
                className="px-5 py-2.5 rounded-2xl bg-[#006838] hover:bg-[#00522c] text-white font-bold text-xs flex items-center gap-1.5 shadow-sm disabled:opacity-40 transition-all"
              >
                <span>Следующий шаг</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
