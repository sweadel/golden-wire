import type { Lang, ServiceId } from '../types';
import { EstimatorsSection } from '../components/EstimatorsSection';
import { PackagesSection } from '../components/PackagesSection';
import { FaqSection } from '../components/FaqSection';

interface ToolsPageProps {
  lang: Lang;
  onApplySpecToQuote: (services: ServiceId[], note: string, sourceLabel: string) => void;
}

export function ToolsPage({ lang, onApplySpecToQuote }: ToolsPageProps) {
  return (
    <div>
      {/* Page Hero Banner */}
      <section className="relative overflow-hidden bg-[#0B1117] py-14 text-white sm:py-16">
        <div className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-80" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex rounded-full border border-[#C9A24D]/35 bg-[#C9A24D]/15 px-3.5 py-1 text-xs font-bold text-[#E8CA7A]">
            {lang === 'ar' ? 'الحاسبات الهندسية • عقود الصيانة • الأسئلة الشائعة' : 'Estimators • AMC Tiers • Engineering FAQ'}
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
            {lang === 'ar'
              ? 'أدوات التخطيط الهندسي وخطط الصيانة السنوية'
              : 'Engineering Sizing Calculators & Maintenance SLAs'}
          </h1>
          <p className="mt-3 max-w-3xl text-base text-slate-300 sm:text-lg">
            {lang === 'ar'
              ? 'قدّر أحمال الطاقة أو سعة الشبكة والتخزين بدقة، ثم اختر عقد الصيانة السنوي المناسب وأرسل المواصفة مباشرة إلى نموذج طلب العرض.'
              : 'Calculate UPS/Generator kVA or PoE/NVR sizing, compare our 3 B2B AMC maintenance tiers, and send your specs straight to our quote form.'}
          </p>
        </div>
      </section>

      <EstimatorsSection lang={lang} onApplySpecToQuote={onApplySpecToQuote} />
      <PackagesSection lang={lang} onSelectPackage={onApplySpecToQuote} />
      <FaqSection lang={lang} />
    </div>
  );
}
