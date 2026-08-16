import React, { useState } from 'react';
import { 
  X, 
  Send, 
  CheckCircle2, 
  Building2, 
  Fuel, 
  Phone, 
  Mail, 
  User, 
  Sparkles,
  MapPin
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface PilotRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PilotRequestModal: React.FC<PilotRequestModalProps> = ({ isOpen, onClose }) => {
  const [stationNumber, setStationNumber] = useState('АЗС №43 (г. Минск, пр. Победителей)');
  const [trkCount, setTrkCount] = useState('6 колонок + 2 ЭЗС Malanka');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+375 ');
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    confetti({
      particleCount: 80,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#006838', '#7fba27', '#FFC600']
    });
    setIsSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl space-y-6 relative text-[#1a1a1a]">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-2xl bg-gray-100 text-gray-500 hover:text-gray-900 hover:bg-gray-200 border border-gray-200 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-50 border-2 border-[#006838] text-[#006838] flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-black text-gray-900">
              Заявка на пилотное тестирование принята!
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 max-w-sm mx-auto leading-relaxed">
              Инженерная группа управления АСУ ТП РУП «ПО «Белоруснефть» свяжется с вами для согласования даты выезда и монтажа Edge AI оборудования на объекте <strong className="text-[#006838]">{stationNumber}</strong>.
            </p>
            <div className="pt-4">
              <button
                onClick={() => {
                  setIsSubmitted(false);
                  onClose();
                }}
                className="px-6 py-2.5 rounded-2xl bg-[#006838] hover:bg-[#00522c] text-white font-bold text-xs shadow-sm transition-all"
              >
                Закрыть окно
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#006838] text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-[#7fba27]" />
                Бесплатный 30-дневный пилот
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-gray-900">
                Заявка на подключение АЗС к SmartVision
              </h3>
              <p className="text-xs text-gray-600">
                Заполните форму для проведения бесплатного пилотного запуска на объекте сети «Белоруснефть».
              </p>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-gray-700 font-semibold mb-1">
                  Номер и адрес АЗС Белоруснефть:
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-[#006838] absolute left-3.5 top-3" />
                  <input
                    type="text"
                    required
                    value={stationNumber}
                    onChange={(e) => setStationNumber(e.target.value)}
                    className="w-full pl-10 pr-3 py-2.5 rounded-2xl bg-gray-50 border border-gray-300 text-gray-900 focus:outline-none focus:border-[#006838] focus:ring-2 focus:ring-[#006838]/20 text-xs font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-1">
                  Количество ТРК и колонок:
                </label>
                <div className="relative">
                  <Fuel className="w-4 h-4 text-amber-500 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    required
                    value={trkCount}
                    onChange={(e) => setTrkCount(e.target.value)}
                    className="w-full pl-10 pr-3 py-2.5 rounded-2xl bg-gray-50 border border-gray-300 text-gray-900 focus:outline-none focus:border-[#006838] focus:ring-2 focus:ring-[#006838]/20 text-xs font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">
                    ФИО ответственного инженера:
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Иванов И.И."
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-gray-50 border border-gray-300 text-gray-900 focus:outline-none focus:border-[#006838] focus:ring-2 focus:ring-[#006838]/20 text-xs font-medium"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-semibold mb-1">
                    Контактный телефон (РБ):
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+375 (29) 123-45-67"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-gray-50 border border-gray-300 text-gray-900 focus:outline-none focus:border-[#006838] focus:ring-2 focus:ring-[#006838]/20 text-xs font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-1">
                  Корпоративный e-mail:
                </label>
                <input
                  type="email"
                  required
                  placeholder="engineer@beloil.by"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-gray-50 border border-gray-300 text-gray-900 focus:outline-none focus:border-[#006838] focus:ring-2 focus:ring-[#006838]/20 text-xs font-medium"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-[#006838] hover:bg-[#00522c] text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-[0.98]"
              >
                <Send className="w-4 h-4 text-[#FFC600]" />
                <span>Отправить заявку на пилот</span>
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
