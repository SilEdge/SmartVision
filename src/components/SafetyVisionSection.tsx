import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Flame, 
  Smartphone, 
  AlertTriangle, 
  StopCircle, 
  Volume2, 
  CheckCircle, 
  Timer, 
  ShieldCheck,
  Zap,
  ArrowRight
} from 'lucide-react';
import { SAFETY_INCIDENTS } from '../data/mockData';

export const SafetyVisionSection: React.FC = () => {
  const [selectedIncident, setSelectedIncident] = useState<number>(0);

  return (
    <section id="safety" className="py-16 md:py-24 bg-[#f0f4f2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
            Нейросетевая защита от аварий <span className="text-red-600">и инцидентов 24/7</span>
          </h2>

          <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
            Автоматическое предотвращение пожаров, обрывов пистолетов и опасных нарушений правил пожарной безопасности Республики Беларусь без человеческого фактора.
          </p>
        </div>

        {/* 4 Core Safety Hazards Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {SAFETY_INCIDENTS.map((incident, idx) => {
            const isSelected = selectedIncident === idx;
            return (
              <button
                key={incident.id}
                onClick={() => setSelectedIncident(idx)}
                className={`p-6 rounded-3xl text-left border transition-all space-y-3 flex flex-col justify-between ${
                  isSelected
                    ? 'bg-red-600 border-red-600 text-white shadow-lg'
                    : 'bg-white border-gray-200 text-gray-700 hover:border-red-400 hover:bg-red-50/40 shadow-xs'
                }`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded-xl uppercase ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : incident.severity === 'critical'
                        ? 'bg-red-100 text-red-700 border border-red-200'
                        : 'bg-amber-100 text-amber-800 border border-amber-200'
                    }`}>
                      {incident.severity === 'critical' ? 'Критический' : 'Высокий риск'}
                    </span>
                    <span className={`text-[11px] font-mono font-bold ${isSelected ? 'text-amber-200' : 'text-[#006838]'}`}>
                      ⏱ {incident.reactionTime}
                    </span>
                  </div>

                  <h3 className={`font-black text-base ${isSelected ? 'text-white' : 'text-gray-900'}`}>
                    {incident.title}
                  </h3>

                  <p className={`text-xs line-clamp-3 leading-relaxed ${isSelected ? 'text-red-100' : 'text-gray-500'}`}>
                    {incident.description}
                  </p>
                </div>

                <div className={`pt-3 border-t flex items-center justify-between text-xs font-bold ${
                  isSelected ? 'border-white/20 text-white' : 'border-gray-100 text-red-600'
                }`}>
                  <span>Подробнее</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Detailed Safety Event Canvas */}
        <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
          
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 pb-5">
            <div className="flex items-center gap-3.5">
              <div className="p-3.5 rounded-2xl bg-red-100 text-red-600 border border-red-200">
                <ShieldAlert className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <span className="text-xs font-mono font-bold text-red-600 uppercase tracking-wider">
                  ИНЦИДЕНТ #{selectedIncident + 1}
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-gray-900">
                  {SAFETY_INCIDENTS[selectedIncident].title}
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-2xl border border-gray-200 text-xs font-mono text-gray-700 font-bold">
              <span>Время реакции:</span>
              <strong className="text-red-600 text-sm font-black">{SAFETY_INCIDENTS[selectedIncident].reactionTime}</strong>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <h4 className="text-xs font-bold text-gray-400 uppercase font-mono tracking-wider">
                  Описание механизма детекции:
                </h4>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {SAFETY_INCIDENTS[selectedIncident].description}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-red-50 border border-red-200 space-y-2">
                <div className="text-xs font-bold text-red-700 flex items-center gap-2">
                  <StopCircle className="w-4 h-4 text-red-600" />
                  Автоматическое управляющее воздействие:
                </div>
                <p className="text-xs text-gray-700 leading-relaxed font-medium">
                  {SAFETY_INCIDENTS[selectedIncident].automatedAction}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2">
                <div className="text-xs font-bold text-[#006838] flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#006838]" />
                  Предотвращенный материальный ущерб:
                </div>
                <p className="text-xs text-gray-700 leading-relaxed font-medium">
                  {SAFETY_INCIDENTS[selectedIncident].preventedDamage}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-1">
                  <span className="text-gray-400 text-[10px] font-mono font-semibold">ГОСТ РБ</span>
                  <div className="text-gray-900 font-bold">ПТЭ и ППБ АЗС РБ</div>
                </div>
                <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-1">
                  <span className="text-gray-400 text-[10px] font-mono font-semibold">Аппаратный шлюз</span>
                  <div className="text-[#006838] font-bold">Аварийный стоп-клапан</div>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
