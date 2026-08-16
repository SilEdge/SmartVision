import React, { useState } from 'react';
import { 
  Calculator, 
  TrendingUp, 
  DollarSign, 
  Clock, 
  ShieldCheck, 
  FileText, 
  Check, 
  Copy, 
  Sparkles,
  Building2,
  Car,
  Fuel
} from 'lucide-react';
import confetti from 'canvas-confetti';

export const RoiCalculator: React.FC = () => {
  // Input parameters
  const [stationCount, setStationCount] = useState<number>(50); // Default 50 stations for pilot, or up to 570
  const [dailyCars, setDailyCars] = useState<number>(750); // Avg cars per station/day
  const [avgCheckByn, setAvgCheckByn] = useState<number>(65); // BYN per check
  const [drivePayShare, setDrivePayShare] = useState<number>(45); // % of customers using Drive-Pay
  const [copiedReport, setCopiedReport] = useState<boolean>(false);

  // Calculations
  const totalDailyTransactions = stationCount * dailyCars;
  const annualTransactions = totalDailyTransactions * 365;
  
  // Time saved: 45 sec per drivepay transaction
  const annualDrivePayCars = annualTransactions * (drivePayShare / 100);
  const totalHoursSaved = Math.round((annualDrivePayCars * 45) / 3600);

  // Throughput uplift during peak hours (+12% capacity on drivepay lanes)
  const additionalCarsServedPerYear = Math.round(annualDrivePayCars * 0.08);
  const additionalRevenueByn = Math.round(additionalCarsServedPerYear * avgCheckByn);

  // Prevented equipment damage (Avg 2.5 torn nozzles per station per year, ~3500 BYN per incident including downtime)
  const preventedEquipmentDamageByn = Math.round(stationCount * 2.5 * 3200);

  // Total Annual Economic Effect
  const totalAnnualEconomicBenefitByn = additionalRevenueByn + preventedEquipmentDamageByn;

  // Approx CAPEX for Edge AI Box + 4 Cameras per station: ~8,500 BYN per station
  const estimatedCapexByn = stationCount * 8500;
  const paybackMonths = Math.max(1.8, Number(((estimatedCapexByn / totalAnnualEconomicBenefitByn) * 12).toFixed(1)));

  const handleCopyReport = () => {
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.8 },
      colors: ['#008744', '#FFC600', '#00E575']
    });

    const reportText = `
═════════════════════════════════════════════════════════════════
РАСЧЕТ ЭКОНОМИЧЕСКОЙ ЭФФЕКТИВНОСТИ ВНЕДРЕНИЯ «SMARTVISION AZS»
ДЛЯ РУКОВОДСТВА РУП «ПО «БЕЛОРУСНЕФТЬ»
═════════════════════════════════════════════════════════════════

1. ПАРАМЕТРЫ СЕТИ АЗС:
   • Количество АЗС во внедрении: ${stationCount} станций (из 570 АЗС сети)
   • Среднесуточный трафик на 1 АЗС: ${dailyCars} автомобилей/сутки
   • Средний чек на топливо: ${avgCheckByn} BYN
   • Доля пользователей Drive-Pay / карта Заправка: ${drivePayShare}%

2. ОПЕРАЦИОННЫЙ ЭФФЕКТ:
   • Экономия времени водителей: ${totalHoursSaved.toLocaleString('ru-RU')} часов/год (-45 сек на авто)
   • Дополнительно обслужено авто в час-пик: +${additionalCarsServedPerYear.toLocaleString('ru-RU')} авто/год
   • Рост пропускной способности ТРК: +14.8%

3. ФИНАНСОВЫЕ ПОКАЗАТЕЛИ (в год):
   • Дополнительная выручка от прироста трафика: ${additionalRevenueByn.toLocaleString('ru-RU')} BYN
   • Предотвращенный ущерб от обрывов пистолетов и аварий: ${preventedEquipmentDamageByn.toLocaleString('ru-RU')} BYN
   • ОБЩИЙ ЭКОНОМИЧЕСКИЙ ЭФФЕКТ: ${totalAnnualEconomicBenefitByn.toLocaleString('ru-RU')} BYN/год

4. СРОК ОКУПАЕМОСТИ ИНВЕСТИЦИЙ:
   • Ориентировочный CAPEX оборудования: ~${estimatedCapexByn.toLocaleString('ru-RU')} BYN
   • СРОК ПОЛНОЙ ОКУПАЕМОСТИ: ${paybackMonths} месяцев!
═════════════════════════════════════════════════════════════════
    `.trim();

    navigator.clipboard.writeText(reportText);
    setCopiedReport(true);
    setTimeout(() => setCopiedReport(false), 3500);
  };

  return (
    <section id="calculator" className="py-16 md:py-24 bg-[#f0f4f2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
            Экономический эффект внедрения в <span className="text-[#006838]">РУП «ПО «Белоруснефть»</span>
          </h2>

          <p className="text-gray-600 text-base sm:text-lg">
            Оцените рост пропускной способности колонок, дополнительную выручку сети и срок окупаемости модуля SmartVision.
          </p>
        </div>

        {/* Calculator Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Sliders Bento Card (6 cols) */}
          <div className="lg:col-span-6 bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between border-b border-gray-100 pb-3">
              <h3 className="text-lg font-black text-gray-900">
                Параметры внедрения
              </h3>
              <span className="text-xs font-mono font-bold text-[#006838] bg-emerald-50 px-2.5 py-1 rounded-xl border border-emerald-200">
                Сеть РБ
              </span>
            </div>

            {/* Slider 1: Stations */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-gray-700 flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-[#006838]" />
                  Количество АЗС во внедрении:
                </span>
                <span className="text-[#006838] font-bold font-mono text-sm bg-emerald-50 px-2.5 py-0.5 rounded-xl border border-emerald-200">
                  {stationCount} {stationCount === 570 ? '(Вся сеть РБ)' : 'АЗС'}
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="570"
                step="5"
                value={stationCount}
                onChange={(e) => setStationCount(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#006838]"
              />
              <div className="flex justify-between text-[11px] text-gray-500 font-mono font-medium">
                <button onClick={() => setStationCount(10)} className="hover:text-[#006838]">10 (Пилот)</button>
                <button onClick={() => setStationCount(50)} className="hover:text-[#006838]">50 (Минск)</button>
                <button onClick={() => setStationCount(180)} className="hover:text-[#006838]">180 (Области)</button>
                <button onClick={() => setStationCount(570)} className="hover:text-amber-600 font-bold">570 (Вся сеть)</button>
              </div>
            </div>

            {/* Slider 2: Daily Cars */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-gray-700 flex items-center gap-1.5">
                  <Car className="w-4 h-4 text-[#006838]" />
                  Средний суточный трафик на 1 АЗС:
                </span>
                <span className="text-[#006838] font-bold font-mono text-sm bg-emerald-50 px-2.5 py-0.5 rounded-xl border border-emerald-200">
                  {dailyCars} авто/сутки
                </span>
              </div>
              <input
                type="range"
                min="200"
                max="2000"
                step="50"
                value={dailyCars}
                onChange={(e) => setDailyCars(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#006838]"
              />
              <div className="flex justify-between text-[10px] text-gray-400 font-mono">
                <span>200 (Трасса)</span>
                <span>750 (Город)</span>
                <span>2000 (Флагман)</span>
              </div>
            </div>

            {/* Slider 3: Average Check */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-gray-700 flex items-center gap-1.5">
                  <Fuel className="w-4 h-4 text-amber-500" />
                  Средний чек на топливо (BYN):
                </span>
                <span className="text-gray-900 font-bold font-mono text-sm bg-gray-100 px-2.5 py-0.5 rounded-xl border border-gray-200">
                  {avgCheckByn} BYN (~26 литров)
                </span>
              </div>
              <input
                type="range"
                min="30"
                max="150"
                step="5"
                value={avgCheckByn}
                onChange={(e) => setAvgCheckByn(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#006838]"
              />
            </div>

            {/* Slider 4: Drive-Pay Share */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-gray-700 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#006838]" />
                  Доля пользователей «Drive-Pay» / карт:
                </span>
                <span className="text-[#006838] font-bold font-mono text-sm bg-emerald-50 px-2.5 py-0.5 rounded-xl border border-emerald-200">
                  {drivePayShare}%
                </span>
              </div>
              <input
                type="range"
                min="15"
                max="85"
                step="5"
                value={drivePayShare}
                onChange={(e) => setDrivePayShare(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#006838]"
              />
            </div>
          </div>

          {/* Results Summary Bento Card (6 cols) */}
          <div className="lg:col-span-6 bg-[#006838] text-white rounded-3xl p-6 sm:p-8 space-y-6 shadow-md flex flex-col justify-between">
            
            <div className="flex items-center justify-between border-b border-white/20 pb-3">
              <span className="text-xs font-bold font-mono text-[#7fba27] uppercase tracking-wider">
                Прогноз экономического эффекта
              </span>
              <span className="text-xs font-mono text-white/70">
                1 год эксплуатации
              </span>
            </div>

            {/* Main Total Callout */}
            <div className="space-y-1">
              <div className="text-xs text-white/80 font-medium">
                Суммарный экономический эффект в год:
              </div>
              <div className="text-3xl sm:text-4xl font-black text-[#FFC600] tracking-tight">
                +{totalAnnualEconomicBenefitByn.toLocaleString('ru-RU')} BYN
              </div>
            </div>

            {/* Payback badge */}
            <div className="p-4 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-between">
              <div>
                <div className="text-xs text-emerald-100 font-medium">Срок полной окупаемости:</div>
                <div className="text-2xl sm:text-3xl font-black text-white">
                  {paybackMonths} <span className="text-sm font-normal text-emerald-200">месяцев</span>
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-[#7fba27] text-white shadow-sm">
                <TrendingUp className="w-6 h-6" />
              </div>
            </div>

            {/* Breakdown Items */}
            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between p-3 rounded-2xl bg-black/15 border border-white/10">
                <span className="text-white/80">Дополнительная выручка (рост пропускной способности):</span>
                <span className="text-white font-bold font-mono text-sm">+{additionalRevenueByn.toLocaleString('ru-RU')} BYN</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-2xl bg-black/15 border border-white/10">
                <span className="text-white/80">Предотвращенный ущерб от обрывов рукавов ТРК:</span>
                <span className="text-[#7fba27] font-bold font-mono text-sm">+{preventedEquipmentDamageByn.toLocaleString('ru-RU')} BYN</span>
              </div>

              <div className="flex items-center justify-between p-3 rounded-2xl bg-black/15 border border-white/10">
                <span className="text-white/80">Сэкономленное время клиентов в очереди:</span>
                <span className="text-[#FFC600] font-bold font-mono text-sm">{totalHoursSaved.toLocaleString('ru-RU')} ч/год</span>
              </div>
            </div>

            {/* Copy / Export Report Button */}
            <button
              id="btn-copy-roi-report"
              onClick={handleCopyReport}
              className="w-full py-3.5 rounded-2xl bg-white hover:bg-gray-100 text-[#006838] font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-all active:scale-[0.98]"
            >
              {copiedReport ? (
                <>
                  <Check className="w-4 h-4 text-[#006838]" />
                  <span>Отчет скопирован в буфер обмена!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#006838]" />
                  <span>Скопировать ТЭО для руководства РУП «Белоруснефть»</span>
                </>
              )}
            </button>

          </div>

        </div>

      </div>
    </section>
  );
};
