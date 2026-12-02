import { useState } from 'react';
import {
  GraduationCap,
  HeartPulse,
  Landmark,
  Factory,
  CheckCircle2,
  ArrowUpLeft,
  ArrowUpRight,
} from 'lucide-react';
import type { Lang, LocalizedText, ServiceId } from '../types';
import { REAL_CLIENTS } from '../data/companyData';
import { useReveal } from '../hooks/useReveal';

interface SectorSolutionsSectionProps {
  lang: Lang;
  onRequestSectorQuote: (services: ServiceId[], note: string, sourceLabel: string) => void;
}

interface SectorProfile {
  id: string;
  icon: typeof GraduationCap;
  label: LocalizedText;
  headline: LocalizedText;
  summary: LocalizedText;
  priorities: LocalizedText[];
  services: ServiceId[];
  clientIds: string[];
}

const SECTORS: SectorProfile[] = [
  {
    id: 'education',
    icon: GraduationCap,
    label: { ar: 'التعليم العالي والجامعات', en: 'Higher Education' },
    headline: {
      ar: 'بنية تحتية عالية الكثافة للحرم الجامعي والمختبرات',
      en: 'High-Density Campus Fiber, Labs & Security Infrastructure',
    },
    summary: {
      ar: 'ربط المباني والكليات بشبكات ألياف ضوئية عالية السرعة، مختبرات Cat6A مفحوصة بأحدث الأجهزة الهندسية، مراكز بيانات مصغرة، ومراقبة شاملة للحرم الجامعي.',
      en: 'Interconnecting faculties with resilient optical fiber backbones, certified Cat6A labs, Micro Data Centers, campus CCTV, and central HVAC.',
    },
    priorities: [
      { ar: 'شبكات Backbone بالألياف الضوئية ولحام دقيق عالي الكفاءة', en: 'Multi-building fiber backbones with precision fusion splicing' },
      { ar: 'تجهيز خزائن الاتصالات والمختبرات بتقارير فحص واعتماد رسمية', en: 'High-density lab cabling with official certification reports' },
      { ar: 'مراقبة أمنية 24/7 وتكييف مركزي للقاعات والمراكز', en: 'Campus-wide 24/7 CCTV and central HVAC engineering' },
    ],
    services: ['networking', 'cctv', 'hvac'],
    clientIds: ['client-zarqa', 'client-mutah'],
  },
  {
    id: 'healthcare',
    icon: HeartPulse,
    label: { ar: 'القطاع الصحي والأنظمة الطبية', en: 'Healthcare & E-Health' },
    headline: {
      ar: 'استمرارية صفرية التوقف للأنظمة الصحية الوطنية والمستشفيات',
      en: 'Zero-Downtime Clinical Networks, Cooling & Backup Power',
    },
    summary: {
      ar: 'تصميم شبكات طبية عالية الموثوقية مع أنظمة UPS أونلاين بزمن تحويل صفري، مولدات احتياطية وتبريد دقيق 24/7 لغرف الخوادم الطبية.',
      en: 'Mission-critical clinical networks backed by 0ms Online UPS, diesel generators, and 24/7 precision cooling for national healthcare IT.',
    },
    priorities: [
      { ar: 'شبكات بيانات طبية مفحوصة 100% دون فقد إشارة', en: '100% Fluke-certified clinical data links' },
      { ar: 'طاقة احتياطية مزدوجة (Online UPS + ATS + مولدات)', en: 'Dual-redundant Online UPS, ATS & backup generation' },
      { ar: 'تكييف دقيق ومستمر 24/7 لغرف السيرفرات الطبية', en: '24/7 precision thermal control for medical server rooms' },
    ],
    services: ['networking', 'power', 'hvac'],
    clientIds: ['client-rms', 'client-hakeem'],
  },
  {
    id: 'government',
    icon: Landmark,
    label: { ar: 'القطاع الحكومي والقضائي', en: 'Government & Judiciary' },
    headline: {
      ar: 'مراكز بيانات مؤمّنة وتوثيق هندسي متكامل للمؤسسات الرسمية',
      en: 'High-Security Data Centers & Documented Institutional Delivery',
    },
    summary: {
      ar: 'تنفيذ غرف خوادم ومراكز بيانات وفق معايير TIA-942 مع أنظمة كاميرات المراقبة والتحكم بالدخول وتوثيق هندسي كامل (Shop & As-Built Drawings).',
      en: 'TIA-942 compliant Data Center builds, IP CCTV & access control, complete shop/as-built documentation, and structured annual SLA maintenance.',
    },
    priorities: [
      { ar: 'توثيق هندسي كامل ومخططات تنفيذية ونهائية (As-Built)', en: 'Complete Shop Drawings, Method Statements & As-Built packs' },
      { ar: 'أنظمة مراقبة IP عالية الدقة والتحكم بالدخول للمباني', en: 'High-security IP CCTV & biometric access control' },
      { ar: 'عقود صيانة سنوية (AMC) بزمن استجابة مضمون', en: 'Preventive Annual Maintenance Contracts with defined SLAs' },
    ],
    services: ['networking', 'cctv', 'power'],
    clientIds: ['client-court', 'client-jiacc', 'client-jcc'],
  },
  {
    id: 'utilities',
    icon: Factory,
    label: { ar: 'الطاقة والمياه والمؤسسات', en: 'Energy, Utilities & Enterprise' },
    headline: {
      ar: 'حلول الطاقة الصناعية واللوحات الكهربائية وغرف الخوادم للمرافق الكبرى',
      en: 'Industrial Power Panels, Generators & Enterprise Server Rooms',
    },
    summary: {
      ar: 'تجميع لوحات التوزيع الرئيسية MDB/ATS، توريد المولدات الصناعية، وبناء البنية التحتية للشبكات والتيار الخفيف لشركات المرافق والمؤسسات.',
      en: 'Custom MDB/ATS industrial power switchboards, diesel generators, and resilient enterprise networking for national utilities and corporations.',
    },
    priorities: [
      { ar: 'لوحات توزيع وتحويل أوتوماتيكي (MDB / ATS) ومولدات صناعية', en: 'Industrial MDB/ATS panels and Cummins/Perkins generators' },
      { ar: 'تمديدات طاقة مزدوجة UPS/PDU لخزائن الخوادم', en: 'Dual-feed UPS/PDU rack power distribution' },
      { ar: 'دعم فني ميداني واختبارات تحميل وصيانة وقائية شاملة', en: 'On-site load testing and mission-critical preventive support' },
    ],
    services: ['power', 'networking', 'cctv'],
    clientIds: ['client-jepco', 'client-miyahuna', 'client-jib', 'client-adtech'],
  },
];

export function SectorSolutionsSection({
  lang,
  onRequestSectorQuote,
}: SectorSolutionsSectionProps) {
  const { ref, visible } = useReveal();
  const [activeSectorId, setActiveSectorId] = useState<string>(SECTORS[0].id);
  const ArrowIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;

  const current = SECTORS.find((s) => s.id === activeSectorId) ?? SECTORS[0];
  const matchedClients = REAL_CLIENTS.filter((c) =>
    current.clientIds.includes(c.id)
  );

  const handleRequestSector = () => {
    const note =
      lang === 'ar'
        ? `[استفسار قطاعي] القطاع: ${current.label.ar} — ${current.headline.ar}`
        : `[Sector Consultation] Sector: ${current.label.en} — ${current.headline.en}`;
    onRequestSectorQuote(current.services, note, current.label[lang]);
  };

  return (
    <section
      id="sectors"
      className="border-y border-slate-200/80 bg-white py-20 sm:py-28"
    >
      <div
        ref={ref}
        className={`reveal ${visible ? 'reveal-visible' : ''} mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`}
      >
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-[#C9A24D]/15 px-3.5 py-1 text-xs font-bold text-[#8A6719] sm:text-sm">
            {lang === 'ar'
              ? 'حلول القطاعات الحيوية وثقة المؤسسات'
              : 'Sector Solutions & Institutional Trust'}
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0B1117] sm:text-4xl">
            {lang === 'ar'
              ? 'خبرة ميدانية موثّقة لدى أبرز القطاعات في الأردن'
              : 'Proven Engineering Across Jordan’s Critical Sectors'}
          </h2>
          <p className="mt-3 text-base text-slate-600">
            {lang === 'ar'
              ? 'اختر قطاعك لاستعراض الحلول الهندسية المخصصة والجهات الوطنية التي وثقت بتنفيذ السلك الذهبي.'
              : 'Select an industry vertical to explore tailored infrastructure capabilities and the verified Jordanian institutions we serve.'}
          </p>
        </div>

        {/* 4 Sector Tabs */}
        <div
          role="tablist"
          aria-label={lang === 'ar' ? 'القطاعات' : 'Industry Sectors'}
          className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4"
        >
          {SECTORS.map((sector) => {
            const Icon = sector.icon;
            const active = sector.id === activeSectorId;
            return (
              <button
                key={sector.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveSectorId(sector.id)}
                className={`min-h-14 flex items-center gap-3 rounded-2xl border px-4 py-3 text-start text-xs font-bold transition-all active:scale-[0.98] sm:text-sm ${
                  active
                    ? 'border-[#C9A24D] bg-[#0B1117] text-[#E8CA7A] shadow-lg'
                    : 'border-slate-200/80 bg-[#F8F7F4]/70 text-[#0B1117] hover:border-[#C9A24D]/50 hover:bg-white'
                }`}
              >
                <Icon
                  className={`h-5 w-5 shrink-0 ${
                    active ? 'text-[#D4AF37]' : 'text-[#8A6719]'
                  }`}
                  aria-hidden="true"
                />
                <span>{sector.label[lang]}</span>
              </button>
            );
          })}
        </div>

        {/* Active Sector Panel */}
        <div className="mt-8 grid items-stretch gap-6 rounded-3xl border border-slate-200/80 bg-[#F8F7F4]/60 p-6 sm:p-10 lg:grid-cols-12">
          {/* Capabilities */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <h3 className="text-xl font-extrabold text-[#0B1117] sm:text-2xl">
                {current.headline[lang]}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {current.summary[lang]}
              </p>

              <ul className="mt-6 space-y-3">
                {current.priorities.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm font-medium text-slate-800"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#967222]"
                      aria-hidden="true"
                    />
                    <span>{item[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={handleRequestSector}
                className="min-h-12 inline-flex items-center gap-2 rounded-xl bg-[#0B1117] px-6 py-3 text-sm font-bold text-[#E8CA7A] transition-colors hover:bg-[#182230] active:scale-[0.98]"
              >
                <span>
                  {lang === 'ar'
                    ? 'اطلب استشارة هندسية لهذا القطاع'
                    : 'Request Consultation for This Sector'}
                </span>
                <ArrowIcon className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Verified Real Clients for This Sector */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-6 lg:col-span-5">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#8A6719]">
                {lang === 'ar'
                  ? 'عملاء فعليون في هذا القطاع'
                  : 'Verified Clients in This Sector'}
              </div>
              <div className="mt-4 space-y-3.5">
                {matchedClients.map((client) => (
                  <div
                    key={client.id}
                    className="flex items-center gap-4 rounded-xl border border-slate-200/80 bg-[#F8F7F4]/60 p-3.5"
                  >
                    <div className="flex h-14 w-18 shrink-0 items-center justify-center rounded-lg bg-white p-1.5 ring-1 ring-black/6">
                      <img
                        src={client.logo}
                        alt={client.name[lang]}
                        loading="lazy"
                        className="max-h-11 max-w-full object-contain"
                      />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[#0B1117]">
                        {client.name[lang]}
                      </div>
                      <div className="mt-0.5 text-xs font-medium text-slate-500">
                        {client.sector[lang]}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* All 9 Clients Mini-Footer */}
            <div className="mt-6 border-t border-slate-100 pt-4 text-xs text-slate-500">
              {lang === 'ar'
                ? 'إجمالي 11 مؤسسة وجامعة وبنك وهيئة أردنية كبرى موثّقة في سجل عملاء السلك الذهبي.'
                : '11 major Jordanian institutions, banks, universities, and utilities verified in Golden Wire’s portfolio.'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
