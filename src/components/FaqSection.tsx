import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import type { Lang } from '../types';
import { FAQ_ITEMS } from '../data/companyData';
import { UI_COPY } from '../data/translations';
import { useReveal } from '../hooks/useReveal';

interface FaqSectionProps {
  lang: Lang;
}

export function FaqSection({ lang }: FaqSectionProps) {
  const { ref, visible } = useReveal();
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);
  const copy = UI_COPY[lang];

  return (
    <section id="faq" className="py-16 sm:py-24">
      <div
        ref={ref}
        className={`reveal ${visible ? 'reveal-visible' : ''} mx-auto max-w-4xl px-4 sm:px-6 lg:px-8`}
      >
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#C9A24D]/15 px-3.5 py-1 text-xs font-bold text-[#8A6719] sm:text-sm">
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.faq.eyebrow}</span>
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0B1117] sm:text-4xl">
            {copy.faq.title}
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            {copy.faq.subtitle}
          </p>
        </div>

        <div className="mt-10 divide-y divide-black/8 overflow-hidden rounded-3xl border border-black/8 bg-white shadow-sm">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="transition-colors">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                  className="min-h-14 flex w-full items-center justify-between gap-4 px-5 py-4 text-start transition-colors hover:bg-[#F8F7F4]/80 sm:px-7 sm:py-5"
                >
                  <span className="text-sm font-bold text-[#0B1117] sm:text-base">
                    {item.question[lang]}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#967222] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="px-5 pb-5 text-sm leading-relaxed text-slate-600 sm:px-7 sm:pb-6 sm:text-base"
                  >
                    {item.answer[lang]}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
