import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { TranslationContent } from '../i18n/translations';

interface FaqSectionProps {
  t: TranslationContent['faq'];
}

export function FaqSection({ t }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-24 md:py-32 bg-gradient-to-b from-transparent via-[#171D38]/75 to-transparent"
    >
      <div className="mx-auto w-[min(1180px,calc(100%-40px))]">
        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-16 items-start">
          <div className="lg:sticky lg:top-28">
            <p className="text-xs font-bold tracking-[0.22em] uppercase text-[#3B82F6] mb-4">
              {t.kicker}
            </p>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] text-balance">
              {t.titleStart}{' '}
              <span className="grad-text">{t.titleAccent}</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#A8B1CC]">
              {t.subtitle}
            </p>
          </div>

          <div className="divide-y divide-[#7C8CC8]/20 border-y border-[#7C8CC8]/20">
            {t.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const buttonId = `faq-button-${idx}`;

              return (
                <div key={item.question} className="py-5 sm:py-6">
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="w-full flex items-start justify-between gap-4 text-left group focus-visible:outline-2 focus-visible:outline-[#3B82F6]"
                    >
                      <span className="text-base sm:text-lg font-bold text-white group-hover:text-[#9db7ff] transition-colors">
                        {item.question}
                      </span>
                      <span className="w-8 h-8 rounded-full border border-[#7C8CC8]/25 bg-white/[0.03] flex items-center justify-center shrink-0 mt-0.5 transition-colors group-hover:border-[#3B82F6]/60">
                        <ChevronDown
                          className={`w-4 h-4 text-[#A8B1CC] transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-white' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </span>
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="mt-3 pr-10 text-[15px] text-[#A8B1CC] leading-relaxed"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
