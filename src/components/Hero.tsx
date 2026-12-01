import {
  Network,
  ShieldCheck,
  Wind,
  Zap,
  MessageCircle,
  ArrowUpLeft,
  ArrowUpRight,
  CheckCircle2,
  FileText,
} from 'lucide-react';
import type { Lang, ServiceId } from '../types';
import { COMPANY_INFO, SERVICES, TRUST_METRICS } from '../data/companyData';
import { UI_COPY } from '../data/translations';
import { useReveal, useCountUp } from '../hooks/useReveal';

interface HeroProps {
  lang: Lang;
  onSelectService: (id: ServiceId) => void;
  onOpenProfile: () => void;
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

export function Hero({ lang, onSelectService, onOpenProfile }: HeroProps) {
  const copy = UI_COPY[lang];
  const ArrowIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;
  const { ref: metricsRef, visible: metricsVisible } = useReveal(0.1);

  const whatsappDirectUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    lang === 'ar'
      ? 'مرحباً فريق السلك الذهبي، أرغب بالاستفسار وطلب عرض سعر هندسي.'
      : 'Hello Golden Wire team, I would like to inquire and request an engineering quote.'
  )}`;

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#0B1117] text-white"
    >
      {/* Engineering Blueprint Grid + Metallic Gold Glow */}
      <div className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-90" />
      <div
        className="pointer-events-none absolute -top-32 start-1/4 h-[420px] w-[420px] rounded-full blur-[120px]"
        style={{ background: 'radial-gradient(circle, rgba(201,162,77,0.22) 0%, rgba(11,17,23,0) 70%)' }}
      />
      <div
        className="pointer-events-none absolute bottom-0 end-0 h-[360px] w-[360px] rounded-full blur-[120px]"
        style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.12) 0%, rgba(11,17,23,0) 70%)' }}
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Primary Content Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A24D]/35 bg-[#C9A24D]/10 px-4 py-1.5 text-xs font-semibold text-[#E8CA7A] sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-[#D4AF37]" aria-hidden="true" />
              <span>{copy.hero.eyebrow}</span>
            </div>

            <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.18]">
              {copy.hero.titleLine1}
              <span className="mt-2 block text-gold-gradient">
                {copy.hero.titleHighlight}
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {copy.hero.subtitle}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#quote"
                className="min-h-12 inline-flex items-center justify-center gap-2 rounded-xl bg-gold-shimmer px-6 py-3.5 text-base font-bold text-[#0B1117] shadow-lg shadow-[#C9A24D]/25 transition-all hover:brightness-105 active:scale-[0.98]"
              >
                <span>{copy.hero.primaryCta}</span>
                <ArrowIcon className="h-5 w-5" aria-hidden="true" />
              </a>

              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-12 inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/6 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-[#C9A24D]/60 hover:bg-white/12 active:scale-[0.98] sm:text-base"
              >
                <MessageCircle className="h-5 w-5 text-[#25D366]" aria-hidden="true" />
                <span>{copy.hero.whatsappCta}</span>
              </a>

              <button
                type="button"
                onClick={onOpenProfile}
                className="min-h-12 inline-flex items-center justify-center gap-2 rounded-xl border border-[#C9A24D]/35 bg-[#C9A24D]/10 px-4 py-3 text-sm font-bold text-[#E8CA7A] transition-all hover:bg-[#C9A24D]/20 active:scale-[0.98]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>{copy.hero.profileCta}</span>
              </button>
            </div>
          </div>

          {/* Engineering Systems Overview Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#C9A24D]/25 bg-[#121A24]/90 p-5 shadow-2xl shadow-black/40 backdrop-blur-xl sm:p-6">
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div>
                  <h2 className="text-base font-bold text-white sm:text-lg">
                    {copy.hero.cardTitle}
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {copy.hero.cardSubtitle}
                  </p>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-500/30">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {copy.hero.cardBadge}
                </span>
              </div>

              <div className="mt-4 grid gap-2.5">
                {SERVICES.map((service) => {
                  const Icon = SERVICE_ICONS[service.id];
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => {
                        onSelectService(service.id);
                        document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-white/8 bg-[#182230]/80 p-3.5 text-start transition-all hover:border-[#C9A24D]/45 hover:bg-[#1E2A3B] active:scale-[0.99]"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#C9A24D]/15 text-[#E8CA7A] ring-1 ring-[#C9A24D]/30 transition-colors group-hover:bg-[#C9A24D] group-hover:text-[#0B1117]">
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
                      <span className="hidden shrink-0 rounded-lg bg-white/5 px-2.5 py-1 text-xs font-semibold text-[#E8CA7A] tabular-nums sm:inline-block">
                        {service.metricValue}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Animated Trust Metrics Bar */}
        <div
          ref={metricsRef}
          className="mt-12 grid grid-cols-2 gap-3 border-t border-white/10 pt-8 sm:gap-5 lg:mt-16 lg:grid-cols-4"
        >
          {TRUST_METRICS.map((metric, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-white/8 bg-white/[0.03] p-4 transition-colors hover:border-[#C9A24D]/30 sm:p-5"
            >
              <div className="text-2xl font-extrabold text-[#E8CA7A] tabular-nums sm:text-3xl">
                <AnimatedMetricValue
                  value={metric.value}
                  numericTarget={metric.numericTarget}
                  suffix={metric.suffix}
                  active={metricsVisible}
                />
              </div>
              <div className="mt-1.5 text-xs font-medium leading-snug text-slate-300 sm:text-sm">
                {metric.label[lang]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
