import React from 'react';
import { 
  Scan, 
  Fuel, 
  ShieldAlert, 
  GitFork, 
  LayoutDashboard, 
  Check, 
  ArrowRight,
  Sparkles
} from 'lucide-react';

interface KeyFeaturesProps {
  onSelectFeature: (featureId: string) => void;
}

export const KeyFeatures: React.FC<KeyFeaturesProps> = () => {
  const features = [
    {
      id: 'anpr',
      badge: 'Модуль 01',
      title: 'Распознавание номеров РБ (ANPR)',
      subtitle: 'Все форматы СТБ 914-99 в любых погодных условиях',
      icon: Scan,
      color: 'emerald',
      description: 'Мгновенное распознавание белорусских государственных регистрационных знаков под углом до 45°, при загрязнении, в темноте и в дождь. Поддержка стандартных номеров («1234 AB-7»), электромобилей («E001 AA-7»), спецсерий («7777 MI-7»), такси («TAX-1892-7») и транзитных.',
      highlights: [
        'Точность распознавания: 99.84% (LPRNet + YOLOv11)',
        'Время инференса кадра: всего 12 мс на GPU',
        'Поддержка электромобилей для сети ЭЗС «Malanka»',
        'Интеграция с базой лояльности РУП «ПО «Белоруснефть»'
      ],
      actionLabel: 'Тестировать OCR номеров',
      targetAnchor: '#anpr-test',
    },
    {
      id: 'zeroclick',
      badge: 'Модуль 02',
      title: 'Бесконтактная заправка Zero-Click',
      subtitle: 'Авто-поиск в Drive-Pay и налив без кассы и смартфона',
      icon: Fuel,
      color: 'amber',
      description: 'Водителю достаточно подъехать к ТРК и вставить пистолет в бак. SmartVision распознает авто, находит привязанную карту в системе «Drive-Pay», проверяет баланс, отправляет команду ТРК на запуск насоса и списывает средства. Чек отправляется в приложение «Заправка».',
      highlights: [
        '0 действий от водителя (не нужно открывать телефон)',
        'Экономия до 45–60 секунд на каждом автомобиле',
        'Полная защита от мошенничества и перелива',
        'Прямое управление контроллерами ТРК (Топаз / Gilbarco)'
      ],
      actionLabel: 'Посмотреть сценарий заправки',
      targetAnchor: '#zeroclick',
    },
    {
      id: 'safety',
      badge: 'Модуль 03',
      title: 'AI Промышленной Безопасности',
      subtitle: 'Предотвращение аварий, курения и обрыва пистолетов ТРК',
      icon: ShieldAlert,
      color: 'red',
      description: 'Нейросетевой страж безопасности АЗС 24/7. Мгновенно выявляет попытку движения с пистолетом в баке (Anti-Driveaway) и перекрывает клапан за 80 мс. Детектирует курение/открытый огонь в опасной зоне 15м, разговор по телефону возле горловины и разливы ГСМ.',
      highlights: [
        'Детекция начала движения с пистолетом за 80 мс',
        'Распознавание сигарет, вейпов, зажигалок в зоне ТРК',
        'Автоматическая блокировка подачи топлива и сирена',
        'Соответствие правилам пожарной безопасности РБ (ППБ)'
      ],
      actionLabel: 'Изучить сценарии безопасности',
      targetAnchor: '#safety',
    },
    {
      id: 'dispatching',
      badge: 'Модуль 04',
      title: 'Оптимизация очередей (Smart Queue)',
      subtitle: 'Прогнозирование времени и навигация водителей',
      icon: GitFork,
      color: 'cyan',
      description: 'Анализ плотности потока, расчет остаточного времени налива по каждой ТРК и вывод рекомендаций на въездную LED-стелу АЗС. Автоматическое перенаправление автомобилей на наименее загруженные ТРК с подходящим типом топлива (АИ-95, ДТ, Газ, ЭЗС).',
      highlights: [
        'Снижение пиковых пробок на АЗС на 22%',
        'Прогноз освобождения колонки с точностью до 5 секунд',
        'Управление динамическими указателями въезда',
        'Балансировка износа насосов и колонок'
      ],
      actionLabel: 'Узнать подробнее',
      targetAnchor: '#simulator',
    },
    {
      id: 'dashboard-roi',
      badge: 'Модуль 05',
      title: 'АРМ Оператора & Калькулятор ROI',
      subtitle: 'Инструмент для операторов и топ-менеджмента Белоруснефть',
      icon: LayoutDashboard,
      color: 'gold',
      description: 'Единая операторская видеостена с интерактивной картой колонок, карточками подъезжающих авто и журналом тревог. Для руководства РУП «ПО «Белоруснефть» интегрирован интерактивный калькулятор финансовой окупаемости внедрения на сеть из 570+ АЗС.',
      highlights: [
        'Рабочее место кассира-оператора под Astra Linux и Windows',
        'Детальный расчет окупаемости и дополнительной выручки',
        'Генерация управленческих отчетов для генеральной дирекции',
        'Интеграция с центральным ЦОД РУП «Белоруснефть» (г. Гомель)'
      ],
      actionLabel: 'Рассчитать экономический эффект',
      targetAnchor: '#calculator',
    }
  ];

  return (
    <section id="features" className="py-16 md:py-24 bg-[#f0f4f2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#1a1a1a] tracking-tight">
            5 ключевых модулей <span className="text-[#006838]">SmartVision AZS</span>
          </h2>

          <p className="text-gray-700 text-base sm:text-lg leading-relaxed font-medium">
            Комплексная программная экосистема глубокого обучения для АЗС «Белоруснефть» с прямым аппаратным управлением контроллерами ТРК.
          </p>
        </div>

        {/* Symmetrical 2-Column Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Card 1: ANPR Module (Top-Left) */}
          <div className="bg-[#006838] text-white rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden flex flex-col justify-between group">
            <div className="space-y-4 relative z-10">
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm font-mono font-black text-white bg-black/30 px-3.5 py-1 rounded-full border border-white/20">
                  {features[0].badge}
                </span>
                <span className="text-xs sm:text-sm font-bold text-emerald-100 flex items-center gap-1.5 bg-white/15 px-3.5 py-1 rounded-full">
                  <Sparkles className="w-4 h-4 text-[#7fba27]" />
                  СТБ 914-99
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3.5 rounded-2xl bg-white/15 border border-white/20 text-[#7fba27]">
                  <Scan className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-white">{features[0].title}</h3>
                  <p className="text-emerald-100 text-sm sm:text-base font-semibold">{features[0].subtitle}</p>
                </div>
              </div>

              <p className="text-white/95 text-sm sm:text-base leading-relaxed">
                {features[0].description}
              </p>

              {/* Belarusian Plate Badges */}
              <div className="pt-2 flex flex-wrap gap-2.5">
                <span className="font-mono text-xs sm:text-sm font-black px-3.5 py-1.5 rounded-xl bg-white text-[#006838] shadow-sm">
                  7214 MI-7 (Стандарт)
                </span>
                <span className="font-mono text-xs sm:text-sm font-black px-3.5 py-1.5 rounded-xl bg-[#7fba27] text-white shadow-sm">
                  E001 AA-7 (Электро / Malanka)
                </span>
                <span className="font-mono text-xs sm:text-sm font-black px-3.5 py-1.5 rounded-xl bg-white text-[#006838] shadow-sm">
                  1234 AB-7
                </span>
                <span className="font-mono text-xs sm:text-sm font-black px-3.5 py-1.5 rounded-xl bg-amber-400 text-black shadow-sm">
                  TAX-1892-7 (Такси)
                </span>
              </div>

              {/* Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {features[0].highlights.map((h, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-white/95 font-medium">
                    <Check className="w-4 h-4 text-[#7fba27] shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 relative z-10">
              <a
                href={features[0].targetAnchor}
                className="inline-flex items-center gap-2 text-sm font-extrabold px-5 py-2.5 rounded-full bg-white text-[#006838] hover:bg-gray-100 transition-all shadow-sm group-hover:translate-x-1 duration-200"
              >
                <span>{features[0].actionLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Card 2: Zero-Click Fueling (Top-Right) */}
          <div className="bg-[#7fba27] text-white rounded-3xl p-6 sm:p-8 shadow-md flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm font-mono font-black text-white bg-black/30 px-3.5 py-1 rounded-full border border-white/20">
                  {features[1].badge}
                </span>
                <span className="text-xs sm:text-sm font-extrabold text-white bg-white/25 px-3.5 py-1 rounded-full">
                  Zero-Click Flow
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3.5 rounded-2xl bg-white/25 border border-white/20 text-white">
                  <Fuel className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-white">{features[1].title}</h3>
                  <p className="text-white text-sm sm:text-base font-semibold">{features[1].subtitle}</p>
                </div>
              </div>

              <p className="text-white text-sm sm:text-base leading-relaxed">
                {features[1].description}
              </p>

              <div className="space-y-2.5 pt-2">
                {features[1].highlights.map((h, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-white font-medium">
                    <Check className="w-4 h-4 text-white shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6">
              <a
                href={features[1].targetAnchor}
                className="inline-flex items-center gap-2 text-sm font-extrabold px-5 py-2.5 rounded-full bg-[#006838] text-white hover:bg-[#00522c] transition-all shadow-sm group-hover:translate-x-1 duration-200"
              >
                <span>{features[1].actionLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Card 3: Safety Vision (Middle-Left) */}
          <div className="bg-white text-[#1a1a1a] rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-200 flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm font-mono font-black text-red-700 bg-red-100 px-3.5 py-1 rounded-full border border-red-200">
                  {features[2].badge}
                </span>
                <span className="text-xs sm:text-sm font-extrabold text-red-700 flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping"></span>
                  80 мс реакция
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3.5 rounded-2xl bg-red-50 text-red-600 border border-red-200">
                  <ShieldAlert className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-[#1a1a1a]">{features[2].title}</h3>
                  <p className="text-gray-700 text-sm sm:text-base font-semibold">{features[2].subtitle}</p>
                </div>
              </div>

              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                {features[2].description}
              </p>

              <div className="space-y-2.5 pt-2">
                {features[2].highlights.map((h, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-800 font-medium">
                    <Check className="w-4 h-4 text-red-600 shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6">
              <a
                href={features[2].targetAnchor}
                className="inline-flex items-center gap-2 text-sm font-extrabold text-red-700 hover:text-red-800 transition-colors group-hover:translate-x-1 duration-200"
              >
                <span>{features[2].actionLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Card 4: Queue Dispatching (Middle-Right) */}
          <div className="bg-white text-[#1a1a1a] rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-200 flex flex-col justify-between group">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm font-mono font-black text-[#006838] bg-[#e6f4ea] px-3.5 py-1 rounded-full border border-[#c3e6cb]">
                  {features[3].badge}
                </span>
                <span className="text-xs sm:text-sm font-extrabold text-[#006838]">
                  -22% пробок на АЗС
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3.5 rounded-2xl bg-[#e6f4ea] text-[#006838] border border-[#c3e6cb]">
                  <GitFork className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-[#1a1a1a]">{features[3].title}</h3>
                  <p className="text-gray-700 text-sm sm:text-base font-semibold">{features[3].subtitle}</p>
                </div>
              </div>

              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                {features[3].description}
              </p>

              <div className="space-y-2.5 pt-2">
                {features[3].highlights.map((h, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-800 font-medium">
                    <Check className="w-4 h-4 text-[#006838] shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6">
              <a
                href={features[3].targetAnchor}
                className="inline-flex items-center gap-2 text-sm font-extrabold text-[#006838] hover:text-[#00522c] transition-colors group-hover:translate-x-1 duration-200"
              >
                <span>{features[3].actionLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Card 5: Operator Dashboard & ROI (Bottom) */}
          <div className="md:col-span-2 bg-gray-900 text-white rounded-3xl p-6 sm:p-8 shadow-md relative overflow-hidden flex flex-col justify-between group">
            <div className="absolute -right-8 -top-8 w-44 h-44 bg-[#7fba27] blur-[100px] opacity-20 pointer-events-none"></div>

            <div className="space-y-4 relative z-10">
              <div className="flex items-center justify-between">
                <span className="text-xs sm:text-sm font-mono font-black text-[#7fba27] bg-white/15 px-3.5 py-1 rounded-full border border-white/20">
                  {features[4].badge}
                </span>
                <span className="text-xs sm:text-sm font-bold text-gray-300">
                  Для руководства РУП «ПО «Белоруснефть»
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3.5 rounded-2xl bg-white/15 border border-white/20 text-[#7fba27]">
                  <LayoutDashboard className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-black text-white">{features[4].title}</h3>
                  <p className="text-gray-300 text-sm sm:text-base font-semibold">{features[4].subtitle}</p>
                </div>
              </div>

              <p className="text-gray-200 text-sm sm:text-base leading-relaxed">
                {features[4].description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {features[4].highlights.map((h, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-gray-200 font-medium">
                    <Check className="w-4 h-4 text-[#7fba27] shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 relative z-10">
              <a
                href={features[4].targetAnchor}
                className="inline-flex items-center gap-2 text-sm font-extrabold px-5 py-2.5 rounded-full bg-[#7fba27] text-white hover:bg-[#6da122] transition-all shadow-sm group-hover:translate-x-1 duration-200"
              >
                <span>{features[4].actionLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
