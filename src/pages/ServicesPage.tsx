import type { Lang, ServiceId } from '../types';
import { ServicesSection } from '../components/ServicesSection';
import { MethodologySection } from '../components/MethodologySection';

interface ServicesPageProps {
  lang: Lang;
  activeService: ServiceId;
  onSelectService: (id: ServiceId) => void;
  onRequestQuoteForService: (id: ServiceId) => void;
}

export function ServicesPage({
  lang,
  activeService,
  onSelectService,
  onRequestQuoteForService,
}: ServicesPageProps) {
  return (
    <div>
      {/* Page Hero Banner */}
      <section className="relative overflow-hidden bg-[#0B1117] py-14 text-white sm:py-18">
        <div className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-80" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex rounded-full border border-[#C9A24D]/35 bg-[#C9A24D]/15 px-3.5 py-1 text-xs font-bold text-[#E8CA7A]">
            {lang === 'ar' ? 'القطاعات الهندسية ومعدات الفحص' : 'Engineering Divisions & Instrumentation'}
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
            {lang === 'ar'
              ? 'حلول البنية التحتية المتكاملة بمعايير عالمية'
              : 'Turnkey Enterprise Infrastructure Solutions'}
          </h1>
          <p className="mt-3 max-w-3xl text-base text-slate-300 sm:text-lg">
            {lang === 'ar'
              ? 'من شبكات Cat6A–Cat8 ومراكز البيانات المفحوصة بأحدث الأجهزة الهندسية، إلى كاميرات المراقبة، المكيفات المركزية والتبريد الدقيق، والمولدات وأنظمة UPS.'
              : 'From certified Cat6A–Cat8 cabling and Micro Data Centers to IP surveillance, central & precision HVAC, and industrial backup power.'}
          </p>
        </div>
      </section>

      <ServicesSection
        lang={lang}
        activeService={activeService}
        onSelectService={onSelectService}
        onRequestQuoteForService={onRequestQuoteForService}
      />

      <MethodologySection lang={lang} />
    </div>
  );
}
