import { CheckCircle2, Shield, Clock, CalendarCheck, ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import type { AmcPackage, Lang, ServiceId } from '../types';
import { AMC_PACKAGES } from '../data/companyData';
import { UI_COPY } from '../data/translations';
import { useReveal } from '../hooks/useReveal';

interface PackagesSectionProps {
  lang: Lang;
  onSelectPackage: (services: ServiceId[], note: string, sourceLabel: string) => void;
}

export function PackagesSection({ lang, onSelectPackage }: PackagesSectionProps) {
  const { ref, visible } = useReveal();
  const copy = UI_COPY[lang];
  const ArrowIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;

  const handleChooseTier = (pkg: AmcPackage) => {
    const note =
      lang === 'ar'
        ? `[طلب عقد صيانة سنوي AMC] الباقة المختارة: ${pkg.name.ar} (${pkg.slaResponse.ar} • ${pkg.visitFrequency.ar})`
        : `[Annual Maintenance Contract Inquiry] Selected Tier: ${pkg.name.en} (${pkg.slaResponse.en} • ${pkg.visitFrequency.en})`;
    onSelectPackage(pkg.servicesIncluded, note, pkg.name[lang]);
  };

  return (
    <section id="packages" className="bg-[#F0EDE6]/65 py-16 sm:py-24">
      <div
        ref={ref}
        className={`reveal ${visible ? 'reveal-visible' : ''} mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`}
      >
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#C9A24D]/15 px-3.5 py-1 text-xs font-bold text-[#8A6719] sm:text-sm">
            <Shield className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.packages.eyebrow}</span>
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0B1117] sm:text-4xl">
            {copy.packages.title}
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            {copy.packages.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {AMC_PACKAGES.map((pkg) => {
            const isFeatured = Boolean(pkg.highlighted);
            return (
              <div
                key={pkg.id}
                className={`relative flex flex-col justify-between rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1 sm:p-8 ${
                  isFeatured
                    ? 'border-[#C9A24D] bg-[#0B1117] text-white shadow-2xl shadow-[#0B1117]/20'
                    : 'border-black/8 bg-white text-[#0B1117] shadow-sm hover:shadow-xl'
                }`}
              >
                {pkg.badge && (
                  <span className="absolute -top-3.5 start-6 inline-flex items-center rounded-full bg-gold-shimmer px-3.5 py-1 text-xs font-extrabold text-[#0B1117] shadow-md">
                    {pkg.badge[lang]}
                  </span>
                )}

                <div>
                  <h3 className="text-xl font-extrabold">{pkg.name[lang]}</h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isFeatured ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {pkg.audience[lang]}
                  </p>

                  {/* SLA & Visits Highlights */}
                  <div
                    className={`mt-5 grid gap-2.5 rounded-2xl p-4 text-xs ${
                      isFeatured
                        ? 'bg-white/[0.06] text-slate-200'
                        : 'bg-[#F8F7F4] text-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-2 font-bold">
                      <Clock className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                      <span>{pkg.slaResponse[lang]}</span>
                    </div>
                    <div className="flex items-center gap-2 font-semibold">
                      <CalendarCheck className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                      <span>{pkg.visitFrequency[lang]}</span>
                    </div>
                  </div>

                  {/* Features */}
                  <ul className="mt-6 space-y-3 text-sm">
                    {pkg.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isFeatured ? 'text-[#E8CA7A]' : 'text-[#967222]'
                          }`}
                          aria-hidden="true"
                        />
                        <span className={isFeatured ? 'text-slate-200' : 'text-slate-700'}>
                          {feat[lang]}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleChooseTier(pkg)}
                  className={`mt-8 min-h-12 flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-all active:scale-[0.98] ${
                    isFeatured
                      ? 'bg-gold-shimmer text-[#0B1117] shadow-lg shadow-[#C9A24D]/25 hover:brightness-105'
                      : 'bg-[#0B1117] text-[#E8CA7A] hover:bg-[#182230]'
                  }`}
                >
                  <span>{copy.packages.cta}</span>
                  <ArrowIcon className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
