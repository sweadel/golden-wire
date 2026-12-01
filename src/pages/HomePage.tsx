import {
  Network,
  ShieldCheck,
  Wind,
  Zap,
  ArrowUpLeft,
  ArrowUpRight,
  SlidersHorizontal,
  Mail,
} from 'lucide-react';
import type { Lang, PageRoute, ServiceId } from '../types';
import { REAL_CLIENTS, SERVICES, SHOWCASE_ITEMS } from '../data/companyData';
import { Hero } from '../components/Hero';
import { VideoShowreel } from '../components/VideoShowreel';
import { useReveal } from '../hooks/useReveal';

interface HomePageProps {
  lang: Lang;
  onNavigate: (route: PageRoute) => void;
  onSelectServiceAndGo: (id: ServiceId) => void;
  onOpenProfile: () => void;
}

const SERVICE_ICONS: Record<ServiceId, typeof Network> = {
  networking: Network,
  cctv: ShieldCheck,
  hvac: Wind,
  power: Zap,
};

export function HomePage({
  lang,
  onNavigate,
  onSelectServiceAndGo,
  onOpenProfile,
}: HomePageProps) {
  const ArrowIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;
  const { ref: pillarsRef, visible: pillarsVisible } = useReveal();
  const { ref: projectsRef, visible: projectsVisible } = useReveal();
  const { ref: clientsRef, visible: clientsVisible } = useReveal();

  const featuredProjects = SHOWCASE_ITEMS.slice(0, 3);

  return (
    <div>
      {/* 1. Luxury Hero */}
      <Hero
        lang={lang}
        onSelectService={onSelectServiceAndGo}
        onOpenProfile={onOpenProfile}
        onNavigate={onNavigate}
      />

      {/* 2. Luxury Engineering Showreel Banner */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <VideoShowreel lang={lang} mode="banner" onNavigate={onNavigate} />
        </div>
      </section>

      {/* 3. Four Core Engineering Pillars Summary */}
      <section className="bg-[#F0EDE6]/70 py-16 sm:py-24">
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
              className="min-h-11 inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#0B1117]/15 bg-white px-4 py-2.5 text-sm font-bold text-[#0B1117] transition-all hover:border-[#C9A24D] hover:bg-[#0B1117] hover:text-[#E8CA7A]"
            >
              <span>{lang === 'ar' ? 'استعراض كافة المواصفات' : 'Explore All Specifications'}</span>
              <ArrowIcon className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((svc) => {
              const Icon = SERVICE_ICONS[svc.id];
              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => onSelectServiceAndGo(svc.id)}
                  className="group flex flex-col justify-between rounded-3xl border border-black/8 bg-white p-6 text-start shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A24D] hover:shadow-xl"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0B1117] text-[#E8CA7A] transition-colors group-hover:bg-gold-shimmer group-hover:text-[#0B1117]">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <span className="text-xs font-bold text-slate-400 tabular-nums">
                        {svc.badge[lang]}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-extrabold text-[#0B1117] leading-snug">
                      {svc.shortTitle[lang]}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {svc.tagline[lang]}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between border-t border-black/6 pt-4 text-xs font-bold text-[#8A6719]">
                    <span className="tabular-nums">{svc.metricValue}</span>
                    <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Featured Field Projects Preview */}
      <section className="py-16 sm:py-24">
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

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredProjects.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate('/projects')}
                className="group flex flex-col overflow-hidden rounded-3xl border border-black/8 bg-white text-start shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#121A24]">
                  <img
                    src={item.image}
                    alt={item.imageAlt[lang]}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 to-transparent" />
                  <span className="absolute bottom-3 start-3 rounded-lg bg-[#0B1117]/85 px-2.5 py-1 text-xs font-bold text-[#E8CA7A] backdrop-blur-sm">
                    {item.tags[0]?.[lang]}
                  </span>
                </div>
                <div className="p-5">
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

      {/* 5. Verified Jordanian Clients Strip */}
      <section className="border-y border-black/6 bg-white py-16 sm:py-20">
        <div
          ref={clientsRef}
          className={`reveal ${clientsVisible ? 'reveal-visible' : ''} mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`}
        >
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex rounded-full bg-[#C9A24D]/15 px-3.5 py-1 text-xs font-bold text-[#8A6719] sm:text-sm">
              {lang === 'ar' ? 'ثقة المؤسسات الوطنية' : 'Trusted by Leading Institutions'}
            </span>
            <h2 className="mt-3 text-2xl font-extrabold text-[#0B1117] sm:text-3xl">
              {lang === 'ar'
                ? 'جهات حكومية وجامعات ومؤسسات كبرى وثقت بالسلك الذهبي'
                : 'Partnering With Jordan’s Premier Institutions & Utilities'}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-3">
            {REAL_CLIENTS.map((client) => (
              <div
                key={client.id}
                className="flex flex-col items-center gap-3 rounded-2xl border border-black/8 bg-[#F8F7F4]/60 p-4 text-center transition-all hover:border-[#C9A24D]/50 hover:bg-white hover:shadow-md sm:flex-row sm:text-start"
              >
                <div className="flex h-14 w-18 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 ring-1 ring-black/6">
                  <img
                    src={client.logo}
                    alt={client.name[lang]}
                    loading="lazy"
                    className="max-h-12 max-w-full object-contain"
                  />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#0B1117] leading-snug">
                    {client.name[lang]}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-[#8A6719]">
                    {client.sector[lang]}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Luxury Bottom CTA Banner */}
      <section className="bg-[#0B1117] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold sm:text-4xl">
            {lang === 'ar'
              ? 'هل تخطط لمشروع شبكات، مراقبة، تكييف أو طاقة احتياطية؟'
              : 'Planning a Networking, Security, HVAC, or Backup Power Project?'}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            {lang === 'ar'
              ? 'استخدم حاسباتنا الهندسية لتقدير الأحمال والسعات خلال ثوانٍ، أو أرسل متطلبات مشروعك مباشرة عبر البريد الإلكتروني للحصول على معاينة مجانية.'
              : 'Estimate your kVA loads or network/CCTV storage in seconds with our engineering calculators, or submit your RFP brief directly via email for a free site survey.'}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="min-h-12 inline-flex items-center gap-2 rounded-xl bg-gold-shimmer px-6 py-3 text-sm font-extrabold text-[#0B1117] shadow-lg shadow-[#C9A24D]/25 transition-all hover:brightness-105 active:scale-[0.98] sm:text-base"
            >
              <Mail className="h-5 w-5" aria-hidden="true" />
              <span>{lang === 'ar' ? 'اطلب عرض سعر عبر البريد' : 'Request Quote via Email'}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/tools')}
              className="min-h-12 inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/6 px-6 py-3 text-sm font-bold text-white transition-all hover:border-[#C9A24D]/60 hover:bg-white/12 sm:text-base"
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
