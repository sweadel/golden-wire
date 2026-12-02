import type { Lang } from '../types';
import {
  CERTIFIED_EQUIPMENT,
  FLUKE_TESTING_SUITE,
  PROCESS_STEPS,
  REAL_CLIENTS,
} from '../data/companyData';
import { UI_COPY } from '../data/translations';
import { useReveal } from '../hooks/useReveal';

interface MethodologySectionProps {
  lang: Lang;
}

export function MethodologySection({ lang }: MethodologySectionProps) {
  const { ref, visible } = useReveal();
  const copy = UI_COPY[lang];

  return (
    <section id="methodology" className="py-16 sm:py-24">
      <div
        ref={ref}
        className={`reveal ${visible ? 'reveal-visible' : ''} mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`}
      >
        {/* 4-Step Engineering Methodology */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#C9A24D]/15 px-3.5 py-1 text-xs font-bold text-[#8A6719] sm:text-sm">
            {copy.methodology.eyebrow}
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0B1117] sm:text-4xl">
            {copy.methodology.title}
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            {copy.methodology.subtitle}
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item) => (
            <div
              key={item.step}
              className="relative flex flex-col rounded-3xl border border-black/8 bg-white p-6 shadow-sm transition-all hover:border-[#C9A24D]/50 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0B1117] text-base font-extrabold text-[#E8CA7A] tabular-nums">
                  {item.step}
                </span>
                <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#C9A24D]/35 to-transparent ms-4" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-[#0B1117]">
                {item.title[lang]}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                {item.description[lang]}
              </p>
            </div>
          ))}
        </div>

        {/* Certified Field Testing & Fiber Splicing Equipment (Real Photos) */}
        <div className="mt-16 rounded-3xl border border-black/8 bg-[#121A24] p-6 text-white shadow-xl sm:p-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C9A24D]/35 bg-[#C9A24D]/15 px-3.5 py-1 text-xs font-bold text-[#E8CA7A]">
              {copy.methodology.equipmentEyebrow}
            </span>
            <h3 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
              {copy.methodology.equipmentTitle}
            </h3>
            <p className="mt-2 text-sm text-slate-300 sm:text-base">
              {copy.methodology.equipmentSubtitle}
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {CERTIFIED_EQUIPMENT.map((equip) => (
              <div
                key={equip.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#182230]/90 transition-all hover:border-[#C9A24D]/45"
              >
                <div className="flex aspect-[4/3] items-center justify-center bg-white p-5">
                  <img
                    src={equip.image}
                    alt={equip.name}
                    loading="lazy"
                    className="max-h-48 w-auto object-contain"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-xs font-bold text-[#E8CA7A]">
                    {equip.role[lang]}
                  </span>
                  <h4 dir="ltr" className="mt-1 text-lg font-extrabold text-white text-start">
                    {equip.name}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {equip.description[lang]}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Expanded Fluke Networks & Fiber Certification Suite */}
          <div className="mt-8 border-t border-white/10 pt-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-base font-extrabold text-[#E8CA7A] sm:text-lg">
                {lang === 'ar'
                  ? 'منظومة أجهزة الفحص والاعتماد (Fluke Networks & Fiber Testing)'
                  : 'Complete Fluke Networks & Optical Fiber Certification Suite'}
              </h4>
              <span dir="ltr" className="text-xs font-mono text-slate-400">
                DSX-8000 • DSX-5000 • LinkIQ™ • OTDR • OLTS
              </span>
            </div>
            <div className="mt-5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
              {FLUKE_TESTING_SUITE.map((tester) => (
                <div
                  key={tester.id}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:border-[#C9A24D]/45"
                >
                  <div dir="ltr" className="text-sm font-extrabold text-white text-start">
                    {tester.name}
                  </div>
                  <div className="mt-1 text-[11px] font-bold text-[#E8CA7A]">
                    {tester.category[lang]}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {tester.summary[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 9 Verified Real Jordanian Clients */}
        <div id="clients" className="mt-20 scroll-mt-24">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#C9A24D]/15 px-3.5 py-1 text-xs font-bold text-[#8A6719] sm:text-sm">
              {copy.methodology.clientsEyebrow}
            </span>
            <h3 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0B1117] sm:text-3xl">
              {copy.methodology.clientsTitle}
            </h3>
            <p className="mt-2.5 text-sm text-slate-600 sm:text-base">
              {copy.methodology.clientsSubtitle}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3">
            {REAL_CLIENTS.map((client) => (
              <div
                key={client.id}
                className="group flex flex-col items-center justify-between rounded-2xl border border-black/8 bg-white p-5 text-center shadow-sm transition-all hover:border-[#C9A24D]/50 hover:shadow-md sm:flex-row sm:gap-4 sm:text-start"
              >
                <div className="flex h-16 w-20 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 ring-1 ring-black/6">
                  <img
                    src={client.logo}
                    alt={client.name[lang]}
                    loading="lazy"
                    className="max-h-14 max-w-full object-contain"
                  />
                </div>
                <div className="mt-3 flex-1 sm:mt-0">
                  <div className="text-sm font-bold text-[#0B1117] leading-snug">
                    {client.name[lang]}
                  </div>
                  <div className="mt-1 text-xs font-medium text-[#8A6719]">
                    {client.sector[lang]}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
