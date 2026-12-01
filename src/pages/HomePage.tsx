import {
  ArrowUpLeft,
  ArrowUpRight,
  SlidersHorizontal,
  Mail,
} from 'lucide-react';
import type { Lang, PageRoute, ServiceId } from '../types';
import { SERVICES, SHOWCASE_ITEMS } from '../data/companyData';
import { Hero } from '../components/Hero';
import { StandardsBar } from '../components/StandardsBar';
import { FacilityBlueprintSection } from '../components/FacilityBlueprintSection';
import { SectorSolutionsSection } from '../components/SectorSolutionsSection';
import { VideoShowreel } from '../components/VideoShowreel';
import { useReveal } from '../hooks/useReveal';

interface HomePageProps {
  lang: Lang;
  onNavigate: (route: PageRoute) => void;
  onSelectServiceAndGo: (id: ServiceId) => void;
  onApplySpecToQuote: (services: ServiceId[], note: string, sourceLabel: string) => void;
  onOpenProfile: () => void;
}

export function HomePage({
  lang,
  onNavigate,
  onSelectServiceAndGo,
  onApplySpecToQuote,
  onOpenProfile,
}: HomePageProps) {
  const ArrowIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;
  const { ref: pillarsRef, visible: pillarsVisible } = useReveal();
  const { ref: projectsRef, visible: projectsVisible } = useReveal();

  const featuredProjects = SHOWCASE_ITEMS.slice(0, 3);

  return (
    <div>
      {/* 1. Calm Global-Grade 2-CTA Hero */}
      <Hero
        lang={lang}
        onSelectService={onSelectServiceAndGo}
        onOpenProfile={onOpenProfile}
        onNavigate={onNavigate}
      />

      {/* 2. Engineering Execution Standards Hairline Bar */}
      <StandardsBar lang={lang} />

      {/* 3. Four Core Engineering Pillars with Real 16:9 Photography */}
      <section className="bg-[#F8F7F4] py-20 sm:py-28">
        <div
          ref={pillarsRef}
          className={`reveal ${pillarsVisible ? 'reveal-visible' : ''} mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`}
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex rounded-full bg-[#C9A24D]/15 px-3.5 py-1 text-xs font-bold text-[#8A6719] sm:text-sm">
                {lang === 'ar' ? 'قطاعاتنا الهندسية' : 'Core Engineering Divisions'}
              </span>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0B1117] sm:text-4xl">
                {lang === 'ar'
                  ? 'أربع ركائز متكاملة لبنية تحتية لا تتوقف'
                  : 'Four Integrated Pillars for Unstoppable Infrastructure'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="min-h-11 inline-flex shrink-0 items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-4 py-2.5 text-sm font-bold text-[#0B1117] transition-all hover:border-[#C9A24D] hover:bg-[#0B1117] hover:text-[#E8CA7A]"
            >
              <span>{lang === 'ar' ? 'استعراض كافة المواصفات' : 'Explore All Specifications'}</span>
              <ArrowIcon className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((svc) => (
              <button
                key={svc.id}
                type="button"
                onClick={() => onSelectServiceAndGo(svc.id)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white text-start shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A24D] hover:shadow-xl"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#121A24]">
                  <img
                    src={svc.image}
                    alt={svc.imageAlt[lang]}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 start-3 text-xs font-bold text-[#E8CA7A] tabular-nums">
                    {svc.metricValue}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="text-base font-extrabold text-[#0B1117] leading-snug">
                      {svc.shortTitle[lang]}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 line-clamp-2">
                      {svc.tagline[lang]}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-bold text-[#8A6719]">
                    <span>{lang === 'ar' ? 'المواصفات الفنية' : 'Technical Specs'}</span>
                    <ArrowIcon className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Signature Special Feature — Interactive Facility Infrastructure Blueprint */}
      <FacilityBlueprintSection
        lang={lang}
        onSelectServiceAndGo={onSelectServiceAndGo}
        onApplyLayerToQuote={onApplySpecToQuote}
      />

      {/* 5. Sector Solutions Selector Mapped to 9 Real Jordanian Clients */}
      <SectorSolutionsSection
        lang={lang}
        onRequestSectorQuote={onApplySpecToQuote}
      />

      {/* 6. Widescreen Engineering Showreel Banner */}
      <section className="bg-[#F8F7F4] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <VideoShowreel lang={lang} mode="banner" onNavigate={onNavigate} />
        </div>
      </section>

      {/* 7. Featured Field Projects Preview */}
      <section className="bg-white py-20 sm:py-28 border-t border-slate-200/80">
        <div
          ref={projectsRef}
          className={`reveal ${projectsVisible ? 'reveal-visible' : ''} mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`}
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex rounded-full bg-[#C9A24D]/15 px-3.5 py-1 text-xs font-bold text-[#8A6719] sm:text-sm">
                {lang === 'ar' ? 'مختارات من أرض الواقع' : 'Selected Field Projects'}
              </span>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0B1117] sm:text-4xl">
                {lang === 'ar'
                  ? 'جودة التنفيذ الميداني في مشاريعنا بالأردن'
                  : 'Proven Field Craftsmanship Across Jordan'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/projects')}
              className="min-h-11 inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#0B1117] px-5 py-2.5 text-sm font-bold text-[#E8CA7A] transition-colors hover:bg-[#182230]"
            >
              <span>{lang === 'ar' ? 'معرض المشاريع والفيديو' : 'View All Projects & Media'}</span>
              <ArrowIcon className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {featuredProjects.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate('/projects')}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-[#F8F7F4]/40 text-start shadow-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-xl"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#121A24]">
                  <img
                    src={item.image}
                    alt={item.imageAlt[lang]}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 to-transparent" />
                  <span className="absolute bottom-3 start-3 rounded-lg bg-[#0B1117]/85 px-2.5 py-1 text-xs font-bold text-[#E8CA7A] backdrop-blur-sm">
                    {item.tags[0]?.[lang]}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-base font-extrabold text-[#0B1117] leading-snug">
                    {item.title[lang]}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 line-clamp-2">
                    {item.summary[lang]}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Calm Luxury Bottom CTA Banner */}
      <section className="bg-[#0B1117] py-20 text-white sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold sm:text-4xl">
            {lang === 'ar'
              ? 'هل تخطط لمشروع شبكات، مراقبة، تكييف أو طاقة احتياطية؟'
              : 'Planning a Networking, Security, HVAC, or Backup Power Project?'}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {lang === 'ar'
              ? 'استخدم حاسباتنا الهندسية لتقدير الأحمال والسعات خلال ثوانٍ، أو أرسل متطلبات مشروعك مباشرة عبر البريد الإلكتروني للحصول على معاينة مجانية.'
              : 'Estimate your kVA loads or network/CCTV storage in seconds with our engineering calculators, or submit your RFP brief directly via email for a free site survey.'}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="min-h-12 inline-flex items-center gap-2 rounded-xl bg-gold-shimmer px-7 py-3.5 text-sm font-extrabold text-[#0B1117] shadow-lg shadow-[#C9A24D]/25 transition-all hover:brightness-105 active:scale-[0.98] sm:text-base"
            >
              <Mail className="h-5 w-5" aria-hidden="true" />
              <span>{lang === 'ar' ? 'اطلب عرض سعر عبر البريد' : 'Request Quote via Email'}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/tools')}
              className="min-h-12 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition-all hover:border-[#C9A24D]/50 hover:bg-white/10 sm:text-base"
            >
              <SlidersHorizontal className="h-4 w-4 text-[#E8CA7A]" aria-hidden="true" />
              <span>{lang === 'ar' ? 'الحاسبة الهندسية وعقود الصيانة' : 'Estimators & AMC Tiers'}</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
