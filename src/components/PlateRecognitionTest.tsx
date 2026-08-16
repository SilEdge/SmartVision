import React, { useState } from 'react';
import { 
  Scan, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles, 
  Car, 
  MapPin, 
  CreditCard, 
  Fuel,
  RefreshCw
} from 'lucide-react';
import { BELARUSIAN_REGIONS, SAMPLE_PLATES } from '../data/mockData';
import { BelarusPlateFlag } from './BelarusPlateFlag';

export const PlateRecognitionTest: React.FC = () => {
  const [inputPlate, setInputPlate] = useState<string>('1234 AB-7');
  const [parsedInfo, setParsedInfo] = useState<{
    valid: boolean;
    regionName: string;
    plateType: 'standard' | 'electric' | 'taxi' | 'transit' | 'unknown';
    suggestedFuel: string;
    hasDrivePay: boolean;
  }>({
    valid: true,
    regionName: 'г. Минск (Код 7)',
    plateType: 'standard',
    suggestedFuel: 'АИ-95',
    hasDrivePay: true,
  });

  const validatePlate = (val: string) => {
    const cleaned = val.trim().toUpperCase();
    setInputPlate(cleaned);

    // Check EV plate (starts with E, e.g. E001 AA-7)
    const evRegex = /^E\d{3}\s?[A-Z]{2}-([1-7])$/;
    // Check standard plate (e.g. 1234 AB-7 or 7777 MI-7)
    const stdRegex = /^(\d{4})\s?([A-Z]{2})-([1-7])$/;
    // Check taxi plate (e.g. TAX-1892-7 or TAX 1234-7)
    const taxiRegex = /^TAX[- ]?\d{4}-([1-7])$/;

    if (evRegex.test(cleaned)) {
      const match = cleaned.match(evRegex);
      const regCode = match ? match[1] : '7';
      setParsedInfo({
        valid: true,
        regionName: `${BELARUSIAN_REGIONS[regCode] || 'Регион ' + regCode} (Электромобиль)`,
        plateType: 'electric',
        suggestedFuel: 'ЭЗС Malanka 120kW',
        hasDrivePay: true,
      });
    } else if (stdRegex.test(cleaned)) {
      const match = cleaned.match(stdRegex);
      const regCode = match ? match[3] : '7';
      setParsedInfo({
        valid: true,
        regionName: BELARUSIAN_REGIONS[regCode] || 'Регион ' + regCode,
        plateType: 'standard',
        suggestedFuel: 'АИ-95 / ДТ-Евро',
        hasDrivePay: true,
      });
    } else if (taxiRegex.test(cleaned)) {
      const match = cleaned.match(taxiRegex);
      const regCode = match ? match[1] : '7';
      setParsedInfo({
        valid: true,
        regionName: `${BELARUSIAN_REGIONS[regCode] || 'Регион ' + regCode} (Таксомотор)`,
        plateType: 'taxi',
        suggestedFuel: 'LPG (Газ) / АИ-92',
        hasDrivePay: true,
      });
    } else if (cleaned.length >= 4) {
      setParsedInfo({
        valid: true,
        regionName: 'Спецсерия / Транзитный формат РБ',
        plateType: 'standard',
        suggestedFuel: 'АИ-95',
        hasDrivePay: true,
      });
    } else {
      setParsedInfo({
        valid: false,
        regionName: 'Некорректный формат',
        plateType: 'unknown',
        suggestedFuel: '-',
        hasDrivePay: false,
      });
    }
  };

  const setPreset = (samplePlate: string) => {
    validatePlate(samplePlate);
  };

  return (
    <section id="anpr-test" className="py-16 md:py-24 bg-[#f0f4f2] relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-10 shadow-sm space-y-8">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-6">
            <div className="space-y-1.5">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900">
                Проверка распознавания <span className="text-[#006838]">белорусских номеров</span>
              </h3>
              <p className="text-base sm:text-lg text-gray-700 font-medium">
                Введите любой белорусский госномер или выберите готовый образец для мгновенного парсинга региона и профиля Drive-Pay.
              </p>
            </div>

            <div className="flex items-center gap-2 bg-emerald-50 px-4 py-2.5 rounded-2xl border border-emerald-200 text-sm font-mono text-[#006838] font-extrabold shrink-0 self-start md:self-auto">
              <span className="w-2.5 h-2.5 rounded-full bg-[#7fba27] animate-pulse"></span>
              <span>LPRNet Inference: 8.4 ms</span>
            </div>
          </div>

          {/* Input & Presets */}
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2.5 items-center">
              <span className="text-sm font-extrabold text-gray-700 mr-2">Образцы форматов РБ:</span>
              {SAMPLE_PLATES.map((sample) => (
                <button
                  key={sample.id}
                  onClick={() => setPreset(sample.plateNumber)}
                  className={`text-sm font-mono font-black px-4 py-2 rounded-xl border transition-all ${
                    inputPlate === sample.plateNumber
                      ? 'bg-[#006838] text-white border-[#006838] shadow-sm scale-105'
                      : 'bg-gray-100 text-gray-800 border-gray-300 hover:border-[#006838]/60 hover:bg-gray-200'
                  }`}
                >
                  {sample.plateNumber}
                </button>
              ))}
            </div>

            {/* Visual Plate Input Canvas */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-2">
              
              {/* Plate Visual Representation */}
              <div className="lg:col-span-6 flex flex-col items-center justify-center p-7 bg-[#f0f4f2] rounded-3xl border border-gray-300 space-y-5">
                <span className="text-sm font-mono font-bold text-gray-700">
                  Визуализация гос. регистрационного знака:
                </span>

                {/* Render Plate */}
                <div 
                  className={`relative flex items-center px-7 py-4 rounded-2xl border-2 shadow-lg font-mono font-black tracking-widest text-3xl sm:text-4xl md:text-5xl select-none transition-all ${
                    parsedInfo.plateType === 'electric'
                      ? 'bg-[#006838] text-white border-[#7fba27]'
                      : parsedInfo.plateType === 'taxi'
                      ? 'bg-[#FFC600] text-black border-amber-500'
                      : 'bg-white text-black border-gray-900'
                  }`}
                >
                  <BelarusPlateFlag 
                    plateType={parsedInfo.plateType === 'electric' ? 'electric' : parsedInfo.plateType === 'taxi' ? 'taxi' : 'standard'}
                    size="lg"
                  />

                  {/* Editable Plate text */}
                  <span>{inputPlate || '1234 AB-7'}</span>
                </div>

                <div className="w-full max-w-sm">
                  <input
                    type="text"
                    value={inputPlate}
                    onChange={(e) => validatePlate(e.target.value)}
                    placeholder="Например: 7777 MI-7"
                    className="w-full px-5 py-3 rounded-2xl bg-white border-2 border-gray-300 text-gray-900 text-center font-mono font-black tracking-widest text-xl focus:outline-none focus:border-[#006838] focus:ring-2 focus:ring-[#006838]/20 shadow-sm"
                  />
                  <div className="text-xs sm:text-sm text-gray-600 text-center mt-2 font-semibold">
                    Поддерживаются коды областей 1..7, префикс E, спецсерии
                  </div>
                </div>
              </div>

              {/* Parsing Card Details */}
              <div className="lg:col-span-6 bg-gray-50 border border-gray-200 rounded-3xl p-6 sm:p-7 space-y-4">
                <div className="flex items-center justify-between border-b border-gray-200 pb-3.5">
                  <span className="text-sm font-black text-gray-800 uppercase tracking-wide">
                    Результат анализа
                  </span>
                  {parsedInfo.valid ? (
                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-[#006838] bg-emerald-100 px-3.5 py-1.5 rounded-full border border-emerald-300">
                      <CheckCircle2 className="w-4 h-4 text-[#006838]" />
                      СТБ 914-99 Валиден (99.8%)
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-red-600 bg-red-100 px-3.5 py-1.5 rounded-full border border-red-200">
                      <AlertCircle className="w-4 h-4" />
                      Неизвестный формат
                    </span>
                  )}
                </div>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-gray-200 shadow-xs">
                    <span className="text-gray-600 flex items-center gap-2.5 font-bold">
                      <MapPin className="w-5 h-5 text-[#006838]" />
                      Регион:
                    </span>
                    <span className="text-gray-900 font-black">{parsedInfo.regionName}</span>
                  </div>

                  <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-gray-200 shadow-xs">
                    <span className="text-gray-600 flex items-center gap-2.5 font-bold">
                      <Car className="w-5 h-5 text-[#006838]" />
                      Тип ТС:
                    </span>
                    <span className="text-gray-900 font-black">
                      {parsedInfo.plateType === 'electric' 
                        ? 'Электромобиль (Зеленый знак)' 
                        : parsedInfo.plateType === 'taxi' 
                        ? 'Таксомотор / Коммерческий' 
                        : 'Легковой автомобиль'}
                    </span>
                  </div>

                  <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-gray-200 shadow-xs">
                    <span className="text-gray-600 flex items-center gap-2.5 font-bold">
                      <Fuel className="w-5 h-5 text-amber-500" />
                      Топливо:
                    </span>
                    <span className="text-[#006838] font-black">{parsedInfo.suggestedFuel}</span>
                  </div>

                  <div className="flex items-center justify-between p-3.5 rounded-2xl bg-white border border-gray-200 shadow-xs">
                    <span className="text-gray-600 flex items-center gap-2.5 font-bold">
                      <CreditCard className="w-5 h-5 text-[#006838]" />
                      «Drive-Pay»:
                    </span>
                    <span className="text-[#006838] font-black">
                      Активен (Карта привязана)
                    </span>
                  </div>
                </div>

                <div className="pt-2 text-xs sm:text-sm text-gray-600 font-medium leading-relaxed">
                  SmartVision передает распознанный номер в контроллер ТРК за <strong className="text-gray-950 font-black">12 миллисекунд</strong> до выхода водителя.
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
