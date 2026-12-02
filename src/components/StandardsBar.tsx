import type { Lang } from '../types';

interface StandardsBarProps {
  lang: Lang;
}

const EXECUTION_STANDARDS = [
  {
    code: 'ANSI/TIA-568',
    label: { ar: 'معيار الكابلات المهيكلة', en: 'Structured Cabling' },
  },
  {
    code: 'ANSI/TIA-942',
    label: { ar: 'بنية مراكز البيانات', en: 'Data Center Infrastructure' },
  },
  {
    code: 'Fluke Networks',
    label: { ar: 'فحص واعتماد الشبكات والألياف', en: 'Copper & Fiber Certification' },
  },
  {
    code: 'ASHRAE TC 9.9',
    label: { ar: 'التبريد الدقيق والـ HVAC', en: 'Thermal & Precision HVAC' },
  },
  {
    code: 'IEC 62040 / N+1',
    label: { ar: 'استمرارية UPS والمولدات', en: 'UPS & Backup Continuity' },
  },
];

export function StandardsBar({ lang }: StandardsBarProps) {
  return (
    <section
      aria-label={
        lang === 'ar'
          ? 'المعايير الهندسية المعتمدة في التنفيذ والفحص'
          : 'Engineering Execution & Testing Standards'
      }
      className="border-y border-slate-200/80 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 divide-y divide-slate-200/80 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-y-0 rtl:lg:divide-x-reverse">
          {EXECUTION_STANDARDS.map((item) => (
            <div
              key={item.code}
              className="flex flex-col justify-center px-4 py-5 text-center transition-colors hover:bg-[#F8F7F4]/70 sm:px-5"
            >
              <span
                dir="ltr"
                className="text-xs font-extrabold tracking-wider text-[#0B1117] tabular-nums sm:text-sm"
              >
                {item.code}
              </span>
              <span className="mt-1 text-[11px] font-medium text-slate-500 sm:text-xs">
                {item.label[lang]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
