import React from 'react';
import { 
  Server, 
  Camera, 
  Cpu, 
  Fuel, 
  ShieldCheck, 
  Database, 
  Monitor, 
  Zap, 
  Lock,
  ArrowRight,
  Workflow
} from 'lucide-react';

export const ArchitectureDiagram: React.FC = () => {
  const nodes = [
    {
      id: 'cams',
      title: 'IP-Камеры 4K RTSP',
      badge: 'Входной поток',
      icon: Camera,
      color: 'emerald',
      desc: 'Въездная группа, обзор ТРК №1-8, ЭЗС Malanka. Потоки H.265 30 FPS.',
    },
    {
      id: 'edge',
      title: 'Edge AI Сервер SmartVision',
      badge: 'Локальный инференс',
      icon: Cpu,
      color: 'amber',
      desc: 'TensorRT 10.2 + YOLOv11 + LPRNet. Детекция номеров РБ за 12 мс, Safety AI.',
    },
    {
      id: 'gateway',
      title: 'Шлюз контроллеров ТРК',
      badge: 'Аппаратный уровень',
      icon: Fuel,
      color: 'emerald',
      desc: 'Прямое управление клапанами (Топаз, Gilbarco, AutoStac, Scheidt&Bachmann).',
    },
    {
      id: 'pos',
      title: 'АСУ АЗС & Облако Drive-Pay',
      badge: 'Биллинг и фискализация',
      icon: Database,
      color: 'cyan',
      desc: 'Интеграция с Belorusneft POS Master, картами «Заправка» и банком-эквайером.',
    },
    {
      id: 'client',
      title: 'АРМ Оператора & Стела',
      badge: 'Интерфейс и навигация',
      icon: Monitor,
      color: 'gold',
      desc: 'Графический терминал кассира и динамическое LED-табло въезда на АЗС.',
    }
  ];

  return (
    <section id="architecture" className="py-16 md:py-24 bg-[#f0f4f2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
            Топология развертывания на <span className="text-[#006838]">АЗС «Белоруснефть»</span>
          </h2>

          <p className="text-gray-600 text-base sm:text-lg">
            Полностью автономный контур On-Premise: видеопоток не покидает периметр АЗС, гарантируя конфиденциальность и нулевую задержку.
          </p>
        </div>

        {/* Bento Architecture Flow Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
          {nodes.map((node, i) => {
            const Icon = node.icon;
            return (
              <div 
                key={node.id}
                className="bg-white border border-gray-200 hover:border-[#006838] rounded-3xl p-6 space-y-3 flex flex-col justify-between transition-all relative group shadow-sm hover:shadow-md"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold text-[#006838] bg-emerald-50 px-2 py-0.5 rounded-xl border border-emerald-200">
                      0{i + 1}
                    </span>
                    <span className="text-[10px] text-gray-500 font-semibold">
                      {node.badge}
                    </span>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-[#006838] w-fit group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-sm font-black text-gray-900">
                    {node.title}
                  </h3>

                  <p className="text-xs text-gray-600 leading-relaxed">
                    {node.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-gray-100 text-[11px] font-mono text-[#006838] font-bold flex items-center justify-between">
                  <span>gRPC / MQTT</span>
                  {i < nodes.length - 1 && (
                    <ArrowRight className="w-3.5 h-3.5 text-gray-400 hidden md:block" />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Security & Standards compliance bento banner */}
        <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-[#006838] shrink-0">
              <Lock className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <h4 className="text-base sm:text-lg font-black text-gray-900">
                Соответствие стандартам Республики Беларусь
              </h4>
              <p className="text-xs sm:text-sm text-gray-600">
                СТБ 914-99 (Знаки регистрационные ТС), ГОСТ 12.1.004-91 (Пожарная безопасность), требования ОАЦ при Президенте РБ по защите информации.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 text-xs font-mono font-bold text-[#006838] shrink-0">
            <span className="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200">
              Astra Linux SE 1.7
            </span>
            <span className="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200">
              On-Premise Only
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
