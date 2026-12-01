import {
  Network,
  ShieldCheck,
  Wind,
  Zap,
  ArrowUpLeft,
  ArrowUpRight,
  Layers,
} from 'lucide-react';
import type { Lang, PageRoute, ServiceId } from '../types';
import { SERVICES, TRUST_METRICS } from '../data/companyData';
import { UI_COPY } from '../data/translations';
import { useReveal, useCountUp } from '../hooks/useReveal';

interface HeroProps {
  lang: Lang;
  onSelectService: (id: ServiceId) => void;
  onOpenProfile: () => void;
  onNavigate: (route: PageRoute) => void;
}

const SERVICE_ICONS: Record<ServiceId, typeof Network> = {
  networking: Network,
  cctv: ShieldCheck,
  hvac: Wind,
  power: Zap,
};

function AnimatedMetricValue({
  value,
  numericTarget,
  suffix = '',
  active,
}: {
  value: string;
  numericTarget?: number;
  suffix?: string;
  active: boolean;
}) {
  const counted = useCountUp(numericTarget ?? 0, active && numericTarget !== undefined);
  if (numericTarget === undefined) {
    return <>{value}</>;
  }
  return (
    <>
      {counted}
      {suffix}
    </>
  );
}

export function Hero({ lang, onSelectService, onNavigate }: HeroProps) {
  const copy = UI_COPY[lang];
  const ArrowIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;
  const { ref: metricsRef, visible: metricsVisible } = useReveal(0.1);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0B1117] text-white"
    >
      {/* Subtle Architectural Grid + Gold Glow */}
      <div className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-75" />
      <div
        className="pointer-events-none absolute -top-40 start-1/4 h-[460px] w-[460px] rounded-full blur-[130px]"
        style={{ background: 'radial-gradient(circle, rgba(201,162,77,0.2) 0%, rgba(11,17,23,0) 70%)' }}
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8 lg:pb-28 lg:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Primary Content Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A24D]/30 bg-[#C9A24D]/10 px-4 py-1.5 text-xs font-semibold text-[#E8CA7A] sm:text-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" aria-hidden="true" />
              <span>{copy.hero.eyebrow}</span>
            </div>

            <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.18]">
              {copy.hero.titleLine1}
              <span className="mt-2 block text-gold-gradient">
                {copy.hero.titleHighlight}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {copy.hero.subtitle}
            </p>

            {/* Clean Dual CTAs (Hick's Law) */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="min-h-12 inline-flex items-center justify-center gap-2 rounded-xl bg-gold-shimmer px-7 py-3.5 text-base font-bold text-[#0B1117] shadow-lg shadow-[#C9A24D]/25 transition-all hover:brightness-105 active:scale-[0.98]"
              >
                <span>{copy.hero.primaryCta}</span>
                <ArrowIcon className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('/services')}
                className="min-h-12 inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-[#C9A24D]/50 hover:bg-white/10 active:scale-[0.98] sm:text-base"
              >
                <Layers className="h-4 w-4 text-[#E8CA7A]" aria-hidden="true" />
                <span>{lang === 'ar' ? 'استكشف الخدمات' : 'Explore Services'}</span>
              </button>
            </div>
          </div>

          {/* Calm Luxury Engineering Overview Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/10 bg-[#121A24]/90 p-6 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-7">
              <div className="border-b border-white/10 pb-4">
                <h2 className="text-base font-bold text-white sm:text-lg">
                  {copy.hero.cardTitle}
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  {copy.hero.cardSubtitle}
                </p>
              </div>

              <div className="mt-5 grid gap-3">
                {SERVICES.map((service) => {
                  const Icon = SERVICE_ICONS[service.id];
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => onSelectService(service.id)}
                      className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-white/8 bg-white/[0.03] p-3.5 text-start transition-all hover:border-[#C9A24D]/40 hover:bg-white/[0.07] active:scale-[0.99]"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C9A24D]/15 text-[#E8CA7A] transition-colors group-hover:bg-[#C9A24D] group-hover:text-[#0B1117]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-white">
                            {service.shortTitle[lang]}
                          </div>
                          <div className="mt-0.5 text-xs text-slate-400 line-clamp-1">
                            {service.tagline[lang]}
                          </div>
                        </div>
                      </div>
                      <span className="hidden shrink-0 text-xs font-bold text-[#E8CA7A] tabular-nums sm:inline-block">
                        {service.metricValue}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Clean Minimal Trust Metrics Strip */}
        <div
          ref={metricsRef}
          className="mt-14 grid grid-cols-2 gap-4 border-t border-white/10 pt-10 sm:gap-6 lg:mt-20 lg:grid-cols-4"
        >
          {TRUST_METRICS.map((metric, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="text-2xl font-extrabold text-[#E8CA7A] tabular-nums sm:text-3xl">
                <AnimatedMetricValue
                  value={metric.value}
                  numericTarget={metric.numericTarget}
                  suffix={metric.suffix}
                  active={metricsVisible}
                />
              </div>
              <div className="text-xs font-medium leading-relaxed text-slate-300 sm:text-sm">
                {metric.label[lang]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
