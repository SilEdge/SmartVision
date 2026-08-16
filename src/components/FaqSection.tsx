import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Sparkles } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Как SmartVision распознает загрязненные или нестандартные белорусские номера?',
      a: 'Модель нейросети LPRNet и ансамбль YOLOv11 обучены на датасете из более чем 1.2 млн реальных снимков камер белорусских АЗС во всех погодных условиях (дождь, снегопад, сумерки, встречная засветка фар). Точность распознавания составляет 99.84% даже при частичном загрязнении номерного знака до 40% площади.',
    },
    {
      q: 'Требуется ли полная замена существующих колонок ТРК на АЗС «Белоруснефть»?',
      a: 'Нет, замена колонок не требуется! SmartVision работает поверх существующей инфраструктуры через универсальный шлюз контроллеров ТРК, поддерживающий протоколы Топаз-103МК/119, Gilbarco 2-wire, Scheidt&Bachmann, Tokheim, AutoStac и POS Master.',
    },
    {
      q: 'Что происходит, если у водителя недостаточно средств в сервисе «Drive-Pay»?',
      a: 'При подъезде автомобиля система за 2 секунды проверяет авторизационный лимит в банке-эквайере. Если баланса недостаточно, на дисплее ТРК и на стеле появляется подсказка о переходе в стандартный режим оплаты через кассу, а налив блокируется до внесения оплаты.',
    },
    {
      q: 'Как обеспечивается конфиденциальность и защита персональных данных?',
      a: 'Система полностью соответствует Закону Республики Беларусь № 99-З «О защите персональных данных». Видеопотоки анализируются локально на Edge AI сервере АЗС (On-Premise) без передачи видео во внешние облачные сервисы. В центральный ЦОД РУП «Белоруснефть» передаются исключительно зашифрованные метаданные транзакций.',
    },
    {
      q: 'Поддерживается ли сеть зарядных станций для электромобилей «Malanka»?',
      a: 'Да! Модуль SmartVision автоматически идентифицирует зеленые номерные знаки серии «E» (например, «E042 AA-7») и электромобили, перенаправляя их к зарядным станциям Malanka с мощностью 120–180 кВт и синхронизируя начало зарядной сессии с приложением Malanka / Drive-Pay.',
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-[#f0f4f2] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="text-center space-y-3">
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
            Часто задаваемые <span className="text-[#006838]">технические вопросы</span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div 
                key={idx}
                className="bg-white border border-gray-200 rounded-3xl overflow-hidden transition-all shadow-xs"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 text-gray-900 font-bold text-sm sm:text-base hover:text-[#006838] transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-[#006838] shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
