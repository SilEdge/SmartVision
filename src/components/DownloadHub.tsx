import React, { useState } from 'react';
import { 
  Download, 
  Server, 
  Monitor, 
  Cpu, 
  Code, 
  Check, 
  Copy, 
  Terminal, 
  FileCode, 
  ShieldCheck, 
  AlertCircle, 
  ExternalLink,
  ChevronDown,
  Sparkles,
  Layers,
  HardDrive
} from 'lucide-react';
import { SOFTWARE_PACKAGES } from '../data/mockData';
import { SoftwarePackage } from '../types';
import confetti from 'canvas-confetti';

interface DownloadHubProps {
  onStartDownload: (pkg: SoftwarePackage) => void;
}

export const DownloadHub: React.FC<DownloadHubProps> = ({ onStartDownload }) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'server' | 'client' | 'hardware' | 'sdk'>('all');
  const [copiedShaId, setCopiedShaId] = useState<string | null>(null);
  const [copiedDockerCmd, setCopiedDockerCmd] = useState<boolean>(false);
  const [expandedRequirementsId, setExpandedRequirementsId] = useState<string | null>(null);

  const filteredPackages = selectedCategory === 'all' 
    ? SOFTWARE_PACKAGES 
    : SOFTWARE_PACKAGES.filter(p => p.category === selectedCategory);

  const handleCopySha = (pkg: SoftwarePackage) => {
    navigator.clipboard.writeText(pkg.sha256);
    setCopiedShaId(pkg.id);
    setTimeout(() => setCopiedShaId(null), 3000);
  };

  const handleCopyDocker = () => {
    const cmd = `docker run -d --name smartvision-belorusneft \\
  --gpus all \\
  --restart always \\
  -p 50051:50051 -p 8080:8080 \\
  -v /opt/smartvision/config:/app/config \\
  belorusneft.by/smartvision/server-core:2.4.2-lts`;
    navigator.clipboard.writeText(cmd);
    setCopiedDockerCmd(true);
    setTimeout(() => setCopiedDockerCmd(false), 3000);
  };

  const handleDownloadClick = (pkg: SoftwarePackage) => {
    confetti({
      particleCount: 60,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#008744', '#FFC600', '#00E575']
    });
    onStartDownload(pkg);
  };

  return (
    <section id="downloads" className="py-16 md:py-24 bg-[#f0f4f2] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
            Скачать программное обеспечение <span className="text-[#006838]">(v2.4.2 LTS)</span>
          </h2>

          <p className="text-gray-600 text-base sm:text-lg">
            Официальные сборки для серверных шкафов Edge AI, рабочих мест операторов АЗС, прошивки контроллеров ТРК и документация разработчика.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {[
            { id: 'all', label: 'Все компоненты (4)' },
            { id: 'server', label: 'Серверный инференс-модуль' },
            { id: 'client', label: 'АРМ Оператора (GUI)' },
            { id: 'hardware', label: 'Шлюз ТРК (Firmware)' },
            { id: 'sdk', label: 'SDK & OpenAPI Pack' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[#006838] text-white shadow-sm'
                  : 'bg-white text-gray-700 border border-gray-200 hover:border-[#006838]/40 hover:bg-gray-50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Software Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPackages.map((pkg) => {
            const isExpanded = expandedRequirementsId === pkg.id;
            return (
              <div 
                key={pkg.id}
                className="bg-white border border-gray-200 hover:border-[#006838]/60 rounded-3xl p-6 sm:p-8 space-y-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-all relative overflow-hidden group"
              >
                {/* LTS Badge */}
                {pkg.isLTS && (
                  <div className="absolute top-5 right-5">
                    <span className="text-[10px] font-mono font-black bg-amber-100 text-amber-900 border border-amber-300 px-2.5 py-1 rounded-xl shadow-xs">
                      LTS ENTERPRISE
                    </span>
                  </div>
                )}

                <div className="space-y-4">
                  {/* Package Header */}
                  <div className="flex items-start gap-4">
                    <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-[#006838] shrink-0">
                      {pkg.category === 'server' && <Server className="w-7 h-7" />}
                      {pkg.category === 'client' && <Monitor className="w-7 h-7" />}
                      {pkg.category === 'hardware' && <Cpu className="w-7 h-7" />}
                      {pkg.category === 'sdk' && <Code className="w-7 h-7" />}
                    </div>

                    <div className="space-y-1 pr-12">
                      <h3 className="text-xl font-black text-gray-900">
                        {pkg.name}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-mono font-bold text-[#006838]">
                        <span>Версия {pkg.version}</span>
                        <span className="text-gray-300">•</span>
                        <span className="text-gray-500">{pkg.fileSize}</span>
                        <span className="text-gray-300">•</span>
                        <span className="text-gray-500">{pkg.releaseDate}</span>
                      </div>
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 leading-relaxed">
                    {pkg.description}
                  </p>

                  {/* Feature Highlights */}
                  <div className="space-y-2 pt-1">
                    <span className="text-xs font-bold text-gray-400 uppercase font-mono tracking-wider">
                      Ключевые возможности сборки:
                    </span>
                    {pkg.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-gray-700 font-medium">
                        <Check className="w-4 h-4 text-[#006838] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* System Requirements Accordion */}
                  <div className="pt-2">
                    <button
                      onClick={() => setExpandedRequirementsId(isExpanded ? null : pkg.id)}
                      className="w-full flex items-center justify-between p-3 rounded-2xl bg-gray-50 border border-gray-200 text-xs font-bold text-gray-700 hover:bg-gray-100 transition-all"
                    >
                      <span className="flex items-center gap-2">
                        <HardDrive className="w-4 h-4 text-amber-500" />
                        Системные требования и ОС
                      </span>
                      <ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                    </button>

                    {isExpanded && (
                      <div className="mt-2 p-4 rounded-2xl bg-gray-900 border border-gray-800 text-xs space-y-2 font-mono text-gray-300 animate-in fade-in duration-200">
                        <div><strong className="text-white">ОС:</strong> {pkg.systemRequirements.os}</div>
                        <div><strong className="text-white">CPU:</strong> {pkg.systemRequirements.cpu}</div>
                        <div><strong className="text-white">ОЗУ (RAM):</strong> {pkg.systemRequirements.ram}</div>
                        <div><strong className="text-white">GPU/NPU:</strong> {pkg.systemRequirements.gpu}</div>
                        <div><strong className="text-white">Диск:</strong> {pkg.systemRequirements.storage}</div>
                        <div className="pt-1 text-[11px] text-[#7fba27] font-sans font-medium">
                          Рекомендуется для: {pkg.recommendedFor}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* SHA-256 Checksum block */}
                  <div className="p-3 rounded-2xl bg-gray-50 border border-gray-200 flex items-center justify-between gap-2 text-xs font-mono">
                    <div className="truncate text-gray-600 text-[11px]">
                      <span className="text-[#006838] font-bold">SHA256: </span>
                      {pkg.sha256}
                    </div>
                    <button
                      onClick={() => handleCopySha(pkg)}
                      className="shrink-0 p-1.5 rounded-xl hover:bg-gray-200 text-gray-700 transition-all"
                      title="Скопировать хеш SHA256"
                    >
                      {copiedShaId === pkg.id ? (
                        <Check className="w-3.5 h-3.5 text-[#006838]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Main Download CTA */}
                <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center gap-3">
                  <button
                    id={`btn-download-${pkg.id}`}
                    onClick={() => handleDownloadClick(pkg)}
                    className="w-full py-3.5 rounded-2xl bg-[#006838] hover:bg-[#00522c] text-white font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-all active:scale-[0.98]"
                  >
                    <Download className="w-4 h-4 text-[#FFC600]" />
                    <span>Скачать {pkg.name} ({pkg.fileSize})</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Docker / Terminal Deployment Box */}
        <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6 sm:p-8 space-y-4 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-800 pb-3">
            <div className="flex items-center gap-2.5">
              <Terminal className="w-5 h-5 text-[#7fba27]" />
              <h3 className="text-base font-bold text-white">
                Быстрый запуск в Docker / Astra Linux для инженеров АСУ ТП
              </h3>
            </div>
            <span className="text-xs font-mono text-[#7fba27] font-bold">
              Docker Registry: belorusneft.by/smartvision
            </span>
          </div>

          <div className="relative">
            <pre className="p-4 rounded-2xl bg-black text-[#7fba27] font-mono text-xs overflow-x-auto leading-relaxed border border-gray-800">
{`docker run -d --name smartvision-belorusneft \\
  --gpus all \\
  --restart always \\
  -p 50051:50051 -p 8080:8080 \\
  -v /opt/smartvision/config:/app/config \\
  belorusneft.by/smartvision/server-core:2.4.2-lts`}
            </pre>

            <button
              onClick={handleCopyDocker}
              className="absolute top-3 right-3 px-3 py-1.5 rounded-xl bg-gray-800 hover:bg-gray-700 text-xs font-mono font-bold text-white border border-gray-700 flex items-center gap-1.5 shadow-sm transition-all"
            >
              {copiedDockerCmd ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#7fba27]" />
                  <span>Скопировано!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Скопировать команду</span>
                </>
              )}
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
