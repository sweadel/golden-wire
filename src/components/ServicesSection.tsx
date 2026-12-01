import {
  Network,
  ShieldCheck,
  Wind,
  Zap,
  CheckCircle2,
  FileCheck2,
  ArrowUpLeft,
  ArrowUpRight,
} from 'lucide-react';
import type { Lang, ServiceId } from '../types';
import { SERVICES } from '../data/companyData';
import { UI_COPY } from '../data/translations';
import { useReveal } from '../hooks/useReveal';

interface ServicesSectionProps {
  lang: Lang;
  activeService: ServiceId;
  onSelectService: (id: ServiceId) => void;
  onRequestQuoteForService: (id: ServiceId) => void;
}

const SERVICE_ICONS: Record<ServiceId, typeof Network> = {
  networking: Network,
  cctv: ShieldCheck,
  hvac: Wind,
  power: Zap,
};

export function ServicesSection({
  lang,
  activeService,
  onSelectService,
  onRequestQuoteForService,
}: ServicesSectionProps) {
  const { ref, visible } = useReveal();
  const copy = UI_COPY[lang];
  const ArrowIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;
  const current = SERVICES.find((s) => s.id === activeService) ?? SERVICES[0];
  const CurrentIcon = SERVICE_ICONS[current.id];

  return (
    <section id="services" className="py-20 sm:py-28">
      <div
        ref={ref}
        className={`reveal ${visible ? 'reveal-visible' : ''} mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`}
      >
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-[#C9A24D]/15 px-3.5 py-1 text-xs font-bold text-[#8A6719] sm:text-sm">
            {copy.services.eyebrow}
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0B1117] sm:text-4xl">
            {copy.services.title}
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            {copy.services.subtitle}
          </p>
        </div>

        {/* 4 Pillar Selector Tabs */}
        <div
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          role="tablist"
          aria-label={copy.services.title}
        >
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id];
            const isSelected = service.id === activeService;
            return (
              <button
                key={service.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`panel-${service.id}`}
                onClick={() => onSelectService(service.id)}
                className={`group flex flex-col justify-between rounded-2xl border p-5 text-start transition-all duration-200 active:scale-[0.98] ${
                  isSelected
                    ? 'border-[#C9A24D] bg-[#0B1117] text-white shadow-xl shadow-[#0B1117]/15'
                    : 'border-slate-200/80 bg-white text-[#0B1117] hover:border-[#C9A24D]/50 hover:shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${
                        isSelected
                          ? 'bg-gold-shimmer text-[#0B1117]'
                          : 'bg-[#F0EDE6] text-[#8A6719] group-hover:bg-[#C9A24D]/20'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span
                      className={`text-xs font-bold tabular-nums ${
                        isSelected ? 'text-[#E8CA7A]' : 'text-slate-400'
                      }`}
                    >
                      {service.badge[lang]}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-bold leading-snug sm:text-lg">
                    {service.shortTitle[lang]}
                  </h3>
                  <p
                    className={`mt-1.5 text-xs leading-relaxed sm:text-sm ${
                      isSelected ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {service.tagline[lang]}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-current/10 pt-3 text-xs font-semibold">
                  <span className={isSelected ? 'text-slate-400' : 'text-slate-500'}>
                    {service.metricLabel[lang]}
                  </span>
                  <span
                    className={`tabular-nums font-bold ${
                      isSelected ? 'text-[#E8CA7A]' : 'text-[#8A6719]'
                    }`}
                  >
                    {service.metricValue}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Pillar Detailed Technical Specification Panel with Real 16:9 Photo */}
        <div
          id={`panel-${current.id}`}
          role="tabpanel"
          className="mt-8 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xl shadow-black/[0.04]"
        >
          <div className="grid lg:grid-cols-12">
            {/* Start Overview + Real Service Image */}
            <div className="flex flex-col justify-between bg-[#121A24] text-white lg:col-span-5">
              <div>
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0B1117]">
                  <img
                    src={current.image}
                    alt={current.imageAlt[lang]}
                    className="h-full w-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121A24] via-[#121A24]/25 to-transparent" />
                  <div className="absolute bottom-3 start-5 inline-flex items-center gap-2 rounded-lg bg-[#0B1117]/85 px-3 py-1 text-xs font-bold text-[#E8CA7A] backdrop-blur-md">
                    <CurrentIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{current.badge[lang]}</span>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <h3 className="text-xl font-extrabold leading-snug text-white sm:text-2xl">
                    {current.title[lang]}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {current.description[lang]}
                  </p>

                  <div className="mt-6">
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {copy.services.standardsHeading}
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {current.standards.map((std) => (
                        <span
                          key={std}
                          dir="ltr"
                          className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-[#E8CA7A]"
                        >
                          {std}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10 p-6 sm:px-8">
                <button
                  type="button"
                  onClick={() => onRequestQuoteForService(current.id)}
                  className="min-h-12 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold-shimmer px-5 py-3 text-sm font-bold text-[#0B1117] shadow-md transition-all hover:brightness-105 active:scale-[0.98]"
                >
                  <span>{copy.services.requestThisService}</span>
                  <ArrowIcon className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* End Technical Specs & Deliverables */}
            <div className="p-6 sm:p-10 lg:col-span-7">
              <div>
                <h4 className="text-base font-bold text-[#0B1117] sm:text-lg">
                  {copy.services.specsHeading}
                </h4>
                <ul className="mt-5 grid gap-3.5">
                  {current.specs.map((spec, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 rounded-2xl bg-[#F8F7F4] p-4 text-sm text-slate-800 sm:text-base"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#967222]"
                        aria-hidden="true"
                      />
                      <span>{spec[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-slate-200/80 pt-7">
                <h4 className="flex items-center gap-2 text-sm font-bold text-[#0B1117] sm:text-base">
                  <FileCheck2 className="h-5 w-5 text-[#967222]" aria-hidden="true" />
                  <span>{copy.services.deliverablesHeading}</span>
                </h4>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {current.deliverables.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-slate-200/80 bg-white p-4 text-xs font-semibold leading-relaxed text-slate-700 sm:text-sm"
                    >
                      {item[lang]}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
