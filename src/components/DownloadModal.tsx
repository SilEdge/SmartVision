import React, { useState, useEffect } from 'react';
import { 
  X, 
  Download, 
  CheckCircle2, 
  FileCode, 
  Terminal, 
  Copy, 
  Check, 
  ShieldCheck, 
  FolderCheck,
  Sparkles
} from 'lucide-react';
import { SoftwarePackage } from '../types';

interface DownloadModalProps {
  pkg: SoftwarePackage | null;
  onClose: () => void;
}

export const DownloadModal: React.FC<DownloadModalProps> = ({ pkg, onClose }) => {
  const [progress, setProgress] = useState<number>(0);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [copiedSha, setCopiedSha] = useState<boolean>(false);

  useEffect(() => {
    if (!pkg) return;
    setProgress(0);
    setIsCompleted(false);

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsCompleted(true);
          return 100;
        }
        return prev + 15;
      });
    }, 150);

    return () => clearInterval(interval);
  }, [pkg]);

  if (!pkg) return null;

  const handleCopySha = () => {
    navigator.clipboard.writeText(pkg.sha256);
    setCopiedSha(true);
    setTimeout(() => setCopiedSha(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl space-y-6 relative overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-2xl bg-gray-100 text-gray-500 hover:text-gray-900 hover:bg-gray-200 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3.5 pr-8">
          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-[#006838]">
            <Download className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-mono text-[#006838] uppercase font-bold">
              Центр загрузок «Белоруснефть»
            </span>
            <h3 className="text-lg sm:text-xl font-black text-gray-900">
              {pkg.name}
            </h3>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-mono font-bold">
            <span className="text-gray-700">
              {isCompleted ? 'Дистрибутив готов к установке' : 'Загрузка пакета...'}
            </span>
            <span className="text-[#006838]">{progress}%</span>
          </div>

          <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden border border-gray-200">
            <div 
              className="h-full bg-gradient-to-r from-[#006838] via-[#7fba27] to-[#006838] transition-all duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex justify-between text-[11px] text-gray-500 font-mono">
            <span>{pkg.codeName}</span>
            <span>{pkg.fileSize}</span>
          </div>
        </div>

        {/* Checksum and verification */}
        <div className="p-3.5 rounded-2xl bg-gray-50 border border-gray-200 space-y-1.5 text-xs font-mono">
          <div className="flex items-center justify-between text-gray-600">
            <span className="text-[#006838] font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              Контрольная сумма SHA-256:
            </span>
            <button
              onClick={handleCopySha}
              className="text-[#006838] hover:underline flex items-center gap-1 font-bold"
            >
              {copiedSha ? <Check className="w-3.5 h-3.5 text-[#006838]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedSha ? 'Скопировано' : 'Копировать'}</span>
            </button>
          </div>
          <div className="truncate text-gray-500 text-[11px]">{pkg.sha256}</div>
        </div>

        {/* Quick Launch Instruction */}
        <div className="space-y-2 text-xs">
          <div className="font-bold text-gray-900 flex items-center gap-1.5">
            <Terminal className="w-4 h-4 text-[#006838]" />
            Инструкция по установке:
          </div>

          {pkg.category === 'server' && (
            <div className="p-3.5 rounded-2xl bg-gray-900 text-[#7fba27] font-mono text-[11px] space-y-1 border border-gray-800">
              <div># 1. Установка пакета в Astra Linux / Ubuntu:</div>
              <div className="text-white">sudo dpkg -i {pkg.codeName}</div>
              <div className="pt-1"># 2. Запуск сервиса нейросетевого инференса:</div>
              <div className="text-white">sudo systemctl enable --now smartvision-core</div>
            </div>
          )}

          {pkg.category === 'client' && (
            <div className="p-3.5 rounded-2xl bg-gray-900 text-[#7fba27] font-mono text-[11px] space-y-1 border border-gray-800">
              <div>1. Запустите инсталлятор {pkg.codeName} от имени администратора.</div>
              <div>2. Укажите IP-адрес локального сервера Edge AI на АЗС (порт 50051).</div>
              <div>3. Авторизуйтесь под учетной записью кассира РУП «Белоруснефть».</div>
            </div>
          )}

          {pkg.category === 'hardware' && (
            <div className="p-3.5 rounded-2xl bg-gray-900 text-[#7fba27] font-mono text-[11px] space-y-1 border border-gray-800">
              <div>1. Подключитесь к сервисному порту RS-485 шлюза ТРК.</div>
              <div>2. Прошейте бинарный образ командой: flash-fw {pkg.codeName}</div>
            </div>
          )}

          {pkg.category === 'sdk' && (
            <div className="p-3.5 rounded-2xl bg-gray-900 text-[#7fba27] font-mono text-[11px] space-y-1 border border-gray-800">
              <div># Установка Python SDK:</div>
              <div className="text-white">pip install ./smartvision_sdk-2.4.0-py3-none-any.whl</div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="pt-2 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-2xl bg-[#006838] hover:bg-[#00522c] text-white font-bold text-xs shadow-sm transition-all"
          >
            Готово
          </button>
        </div>

      </div>
    </div>
  );
};
