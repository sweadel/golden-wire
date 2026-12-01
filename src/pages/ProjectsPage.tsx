import type { Lang, ServiceId } from '../types';
import { VideoShowreel } from '../components/VideoShowreel';
import { ShowcaseSection } from '../components/ShowcaseSection';

interface ProjectsPageProps {
  lang: Lang;
  onRequestSimilarProject: (services: ServiceId[], note: string, sourceLabel: string) => void;
}

export function ProjectsPage({ lang, onRequestSimilarProject }: ProjectsPageProps) {
  return (
    <div>
      {/* Page Hero Banner */}
      <section className="relative overflow-hidden bg-[#0B1117] py-14 text-white sm:py-18">
        <div className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-80" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex rounded-full border border-[#C9A24D]/35 bg-[#C9A24D]/15 px-3.5 py-1 text-xs font-bold text-[#E8CA7A]">
            {lang === 'ar' ? 'المشاريع الميدانية والعرض المرئي' : 'Field Portfolio & Media Showreel'}
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
            {lang === 'ar'
              ? 'مشاريعنا الميدانية ودراسات الحالة في الأردن'
              : 'Real Field Installations & Case Studies'}
          </h1>
          <p className="mt-3 max-w-3xl text-base text-slate-300 sm:text-lg">
            {lang === 'ar'
              ? 'شاهد العرض المرئي التفاعلي لأعمالنا، قارن بين مراحل التنفيذ قبل وبعد، وتصفح دراسات الحالة الموثّقة لفريق السلك الذهبي.'
              : 'Explore our interactive multi-chapter engineering showreel, compare before-and-after rack builds, and inspect documented field case studies.'}
          </p>

          {/* Full Cinema Showreel */}
          <div className="mt-10">
            <VideoShowreel lang={lang} mode="full" />
          </div>
        </div>
      </section>

      <ShowcaseSection
        lang={lang}
        onRequestSimilarProject={onRequestSimilarProject}
      />
    </div>
  );
}
