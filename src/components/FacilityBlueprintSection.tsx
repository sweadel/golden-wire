import { useState } from 'react';
import {
  Network,
  ShieldCheck,
  Wind,
  Zap,
  ArrowUpLeft,
  ArrowUpRight,
  CheckCircle2,
  Compass,
} from 'lucide-react';
import type { Lang, LocalizedText, ServiceId } from '../types';
import { useReveal } from '../hooks/useReveal';

interface FacilityBlueprintSectionProps {
  lang: Lang;
  onSelectServiceAndGo: (id: ServiceId) => void;
  onApplyLayerToQuote: (services: ServiceId[], note: string, sourceLabel: string) => void;
}

interface BlueprintLayer {
  id: ServiceId;
  code: string;
  label: LocalizedText;
  zone: LocalizedText;
  role: LocalizedText;
  standards: string[];
  deliverables: LocalizedText[];
}

const BLUEPRINT_LAYERS: BlueprintLayer[] = [
  {
    id: 'networking',
    code: 'SYS-01',
    label: {
      ar: 'الشبكات والألياف الضوئية',
      en: 'Fiber & Structured Cabling',
    },
    zone: {
      ar: 'خزائن الخوادم • المسارات العلوية للألياف • التوزيع الرئيسي',
      en: 'Server Racks • Overhead Fiber Raceway • Core Distribution',
    },
    role: {
      ar: 'العمود الفقري لنقل البيانات بسرعات 10G/40G عبر كابلات Cat6A–Cat8 والألياف الضوئية المفحوصة بأجهزة Fluke Networks (DSX-8000 / DSX-5000 / LinkIQ / OTDR / OLTS) ولحام Fujikura/FITEL.',
      en: 'High-speed 10G/40G enterprise backbone engineered with Cat6A–Cat8 copper and optical fiber, certified via Fluke Networks (DSX-8000, DSX-5000, LinkIQ™, OTDR & OLTS Fiber) and Fujikura/FITEL splicers.',
    },
    standards: ['Fluke DSX-8000 / 5000', 'LinkIQ™ (LiQ)', 'OTDR & OLTS Fiber', 'ANSI/TIA-568 / 942'],
    deliverables: [
      { ar: 'مخططات تنفيذية ونهائية (Shop & As-Built)', en: 'Full Shop & As-Built Drawings' },
      { ar: 'تقارير فحص Fluke لكل منفذ', en: 'Per-Port Fluke Pass Reports' },
      { ar: 'ترقيم صناعي شامل للراكات والمسارات', en: 'Industrial Rack & Link Labeling' },
    ],
  },
  {
    id: 'cctv',
    code: 'SYS-02',
    label: {
      ar: 'كاميرات المراقبة والتيار الخفيف',
      en: 'CCTV & Low Current',
    },
    zone: {
      ar: 'المحيط الخارجي • المداخل • غرفة التحكم والمراقبة (NOC)',
      en: 'Perimeter & Entrances • Access Control • Security Control Desk',
    },
    role: {
      ar: 'تغطية أمنية شاملة دون نقاط عمياء بكاميرات IP/Analog بدقة 4K ورؤية ليلية 360° وتخزين NVR آمن مع تحكم ذكي بالدخول ومراقبة 24/7.',
      en: 'Zero-blind-spot 4K IP & Analog surveillance with 360° night vision, redundant NVR storage, biometric access control, and 24/7 remote monitoring.',
    },
    standards: ['ONVIF Profile S/T', 'IEC 62676', 'PoE+ IEEE 802.3at', '24/7 NVR'],
    deliverables: [
      { ar: 'دراسة زوايا الرؤية والتغطية الكاملة', en: 'Zero-Blind-Spot Coverage Map' },
      { ar: 'برمجة الصلاحيات والمراقبة عبر الهاتف', en: 'Encrypted Mobile & NOC Monitoring' },
      { ar: 'تكامل أنظمة الدخول والبدالات الشبكية', en: 'Access Control & IP PBX Integration' },
    ],
  },
  {
    id: 'hvac',
    code: 'SYS-03',
    label: {
      ar: 'التكييف المركزي والتبريد الدقيق',
      en: 'Central & Precision HVAC',
    },
    zone: {
      ar: 'التبريد الدقيق In-Room Cooling و In-Row Cooling • احتواء الممر البارد • الدكت المركزي',
      en: 'In-Room Cooling & In-Row Cooling • Cold-Aisle Containment • Central Ducting',
    },
    role: {
      ar: 'تحكم حراري دقيق 24/7 لغرف السيرفرات بنظامي In-Room Cooling (وحدات CRAC) و In-Row Cooling (التبريد بين الصفوف عالية الكثافة)، إلى جانب أنظمة VRF/VRV للمباني الإدارية.',
      en: 'Continuous 24/7 Data Center thermal control with both In-Room Cooling (perimeter CRAC) and In-Row Cooling (high-density close-coupled), paired with commercial VRF/VRV.',
    },
    standards: ['In-Room Cooling', 'In-Row Cooling', 'ASHRAE TC 9.9', 'Inverter VRF/VRV'],
    deliverables: [
      { ar: 'حساب الأحمال الحرارية للغرف والمبنى', en: 'Facility & Server Thermal Load Study' },
      { ar: 'مخططات مجاري الهواء والعزل الصوتي', en: 'Insulated Ductwork & Airflow Plans' },
      { ar: 'اختبار وموازنة تدفق الهواء (T&B)', en: 'Airflow Testing & Balancing (T&B)' },
    ],
  },
  {
    id: 'power',
    code: 'SYS-04',
    label: {
      ar: 'المولدات ولوحات ATS وأنظمة UPS',
      en: 'UPS, ATS & Generators',
    },
    zone: {
      ar: 'غرفة المولد الديزل • لوحة MDB/ATS • سلسلة UPS و PDU المزدوجة',
      en: 'Generator Plant Room • MDB/ATS Panel • Redundant UPS & PDU Chain',
    },
    role: {
      ar: 'ضمان استمرارية الأعمال بلا انقطاع عبر مولدات ديزل صناعية (Cummins/Perkins)، لوحات تحويل أوتوماتيكي ATS، وأنظمة Online UPS بزمن تحويل صفري.',
      en: 'Uninterrupted power continuity combining industrial diesel generators (Cummins/Perkins), automated ATS switchboards, and 0ms Online UPS.',
    },
    standards: ['IEC/EN 62040', 'N+1 Redundancy', 'ISO 8528', 'ATS Auto-Switch'],
    deliverables: [
      { ar: 'دراسة الأحمال الكهربائية وهامش الأمان 25%', en: 'Load Sizing With 25% Safety Headroom' },
      { ar: 'تجميع وفحص لوحات MDB و ATS', en: 'Custom MDB & ATS Panel Assembly' },
      { ar: 'اختبار التحميل والتشغيل الفعلي بالموقع', en: 'On-Site Load Commissioning Tests' },
    ],
  },
];

const LAYER_ICONS: Record<ServiceId, typeof Network> = {
  networking: Network,
  cctv: ShieldCheck,
  hvac: Wind,
  power: Zap,
};

export function FacilityBlueprintSection({
  lang,
  onSelectServiceAndGo,
  onApplyLayerToQuote,
}: FacilityBlueprintSectionProps) {
  const { ref, visible } = useReveal();
  const [activeLayer, setActiveLayer] = useState<ServiceId>('networking');
  const ArrowIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;

  const current =
    BLUEPRINT_LAYERS.find((l) => l.id === activeLayer) ?? BLUEPRINT_LAYERS[0];
  const CurrentIcon = LAYER_ICONS[current.id];

  const handleRequestLayer = () => {
    const note =
      lang === 'ar'
        ? `[استفسار من المخطط الهندسي التفاعلي] النظام: ${current.label.ar} (${current.standards.join(' / ')})`
        : `[Interactive Blueprint Inquiry] Subsystem: ${current.label.en} (${current.standards.join(' / ')})`;
    onApplyLayerToQuote([current.id], note, current.label[lang]);
  };

  return (
    <section
      id="blueprint"
      className="relative overflow-hidden bg-[#0B1117] py-20 text-white sm:py-28"
    >
      <div className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-65" />

      <div
        ref={ref}
        className={`reveal ${visible ? 'reveal-visible' : ''} relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`}
      >
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C9A24D]/35 bg-[#C9A24D]/12 px-3.5 py-1 text-xs font-bold text-[#E8CA7A]">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {lang === 'ar'
                  ? 'المخطط الهندسي التفاعلي للمنشأة'
                  : 'Interactive Facility Infrastructure Blueprint'}
              </span>
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              {lang === 'ar'
                ? 'كيف تتكامل أنظمتنا الأربعة داخل منشأتك'
                : 'How All Four Engineering Layers Unite Inside Your Facility'}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {lang === 'ar'
                ? 'اختر أي طبقة أو منطقة على المخطط المعماري لاستكشاف دورها الهندسي ومعايير التنفيذ والفحص المعتمدة.'
                : 'Select any system layer or hotspot on the architectural diagram to inspect its engineering role, compliance standards, and deliverables.'}
            </p>
          </div>

          {/* 4 Interactive Layer Selector Pills */}
          <div
            role="tablist"
            aria-label={
              lang === 'ar' ? 'طبقات البنية التحتية' : 'Infrastructure Layers'
            }
            className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
          >
            {BLUEPRINT_LAYERS.map((layer) => {
              const Icon = LAYER_ICONS[layer.id];
              const isActive = layer.id === activeLayer;
              return (
                <button
                  key={layer.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveLayer(layer.id)}
                  className={`min-h-11 inline-flex items-center justify-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition-all active:scale-[0.98] ${
                    isActive
                      ? 'border-[#D4AF37] bg-gold-shimmer text-[#0B1117] shadow-md shadow-[#C9A24D]/25'
                      : 'border-white/10 bg-white/[0.04] text-slate-200 hover:border-[#C9A24D]/40 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{layer.label[lang]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Architectural SVG Blueprint + Technical Inspector */}
        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-12">
          {/* Interactive SVG Architectural Cutaway (forced LTR for deterministic vector geometry) */}
          <div
            dir="ltr"
            className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#0F1722] p-4 shadow-2xl sm:p-6 lg:col-span-7"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3 text-[11px] font-mono text-slate-400">
              <span>GOLDEN-WIRE // ARCH-BLUEPRINT REV 4.0</span>
              <span className="text-[#E8CA7A]">{current.code} ACTIVE</span>
            </div>

            <svg
              viewBox="0 0 720 420"
              role="img"
              aria-label={
                lang === 'ar'
                  ? 'مخطط هندسي تفاعلي للبنية التحتية للمنشأة'
                  : 'Interactive enterprise facility infrastructure blueprint'
              }
              className="my-3 h-auto w-full"
            >
              <defs>
                <pattern
                  id="bpGrid"
                  width="24"
                  height="24"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 24 0 L 0 0 0 24"
                    fill="none"
                    stroke="rgba(255,255,255,0.04)"
                    strokeWidth="1"
                  />
                </pattern>
                <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Background Grid */}
              <rect width="720" height="420" rx="16" fill="#0B1117" />
              <rect width="720" height="420" rx="16" fill="url(#bpGrid)" />

              {/* Outer Facility Structural Walls */}
              <rect
                x="32"
                y="32"
                width="656"
                height="356"
                rx="10"
                fill="none"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1.5"
              />

              {/* Room Partitions */}
              {/* 1. Data Center Core (Top-Left) */}
              <rect
                x="48"
                y="48"
                width="310"
                height="170"
                rx="6"
                fill={
                  activeLayer === 'networking'
                    ? 'rgba(201,162,77,0.10)'
                    : 'rgba(255,255,255,0.02)'
                }
                stroke={
                  activeLayer === 'networking'
                    ? '#D4AF37'
                    : 'rgba(255,255,255,0.14)'
                }
                strokeWidth={activeLayer === 'networking' ? '1.8' : '1'}
                className="cursor-pointer transition-all"
                onClick={() => setActiveLayer('networking')}
              />
              <text
                x="64"
                y="72"
                fill={activeLayer === 'networking' ? '#E8CA7A' : '#94A3B8'}
                fontSize="11"
                fontFamily="monospace"
                fontWeight="700"
              >
                01 // DATA CENTER &amp; FIBER CORE
              </text>
              {/* Server Racks inside Data Center */}
              {[72, 126, 180, 234].map((rx) => (
                <g key={rx} onClick={() => setActiveLayer('networking')} className="cursor-pointer">
                  <rect
                    x={rx}
                    y="92"
                    width="42"
                    height="96"
                    rx="4"
                    fill="#121A24"
                    stroke={
                      activeLayer === 'networking'
                        ? '#D4AF37'
                        : 'rgba(255,255,255,0.2)'
                    }
                    strokeWidth="1.2"
                  />
                  <line x1={rx + 8} y1="108" x2={rx + 34} y2="108" stroke="rgba(255,255,255,0.25)" strokeWidth="2" />
                  <line x1={rx + 8} y1="120" x2={rx + 34} y2="120" stroke="rgba(255,255,255,0.25)" strokeWidth="2" />
                  <line x1={rx + 8} y1="132" x2={rx + 34} y2="132" stroke="rgba(255,255,255,0.25)" strokeWidth="2" />
                  <circle
                    cx={rx + 32}
                    cy="174"
                    r="3"
                    fill={activeLayer === 'networking' ? '#D4AF37' : '#334155'}
                  />
                </g>
              ))}
              {/* Overhead Fiber Raceway Path */}
              <path
                d="M 93 92 L 93 82 L 420 82 L 420 130"
                fill="none"
                stroke={
                  activeLayer === 'networking'
                    ? '#D4AF37'
                    : 'rgba(148,163,184,0.28)'
                }
                strokeWidth={activeLayer === 'networking' ? '2.5' : '1.2'}
                strokeDasharray={activeLayer === 'networking' ? 'none' : '4 4'}
                filter={activeLayer === 'networking' ? 'url(#goldGlow)' : undefined}
              />

              {/* 2. Precision HVAC / CRAC & Cold-Aisle Zone (Top-Right) */}
              <rect
                x="374"
                y="48"
                width="298"
                height="170"
                rx="6"
                fill={
                  activeLayer === 'hvac'
                    ? 'rgba(201,162,77,0.10)'
                    : 'rgba(255,255,255,0.02)'
                }
                stroke={
                  activeLayer === 'hvac'
                    ? '#D4AF37'
                    : 'rgba(255,255,255,0.14)'
                }
                strokeWidth={activeLayer === 'hvac' ? '1.8' : '1'}
                className="cursor-pointer transition-all"
                onClick={() => setActiveLayer('hvac')}
              />
              <text
                x="390"
                y="72"
                fill={activeLayer === 'hvac' ? '#E8CA7A' : '#94A3B8'}
                fontSize="11"
                fontFamily="monospace"
                fontWeight="700"
              >
                03 // CENTRAL &amp; PRECISION HVAC
              </text>
              {/* CRAC / VRF Units + Airflow Ducts */}
              <rect
                x="560"
                y="94"
                width="92"
                height="104"
                rx="6"
                fill="#121A24"
                stroke={activeLayer === 'hvac' ? '#D4AF37' : 'rgba(255,255,255,0.2)'}
                strokeWidth="1.3"
                className="cursor-pointer"
                onClick={() => setActiveLayer('hvac')}
              />
              <text x="576" y="148" fill="#E2E8F0" fontSize="10" fontFamily="monospace">
                CRAC / VRF
              </text>
              <path
                d="M 560 124 L 405 124 M 560 156 L 405 156 M 560 184 L 440 184"
                fill="none"
                stroke={activeLayer === 'hvac' ? '#D4AF37' : 'rgba(148,163,184,0.25)'}
                strokeWidth={activeLayer === 'hvac' ? '2.2' : '1.2'}
                strokeDasharray="6 4"
                filter={activeLayer === 'hvac' ? 'url(#goldGlow)' : undefined}
              />

              {/* 3. Generator, ATS & UPS Plant Room (Bottom-Left) */}
              <rect
                x="48"
                y="234"
                width="310"
                height="138"
                rx="6"
                fill={
                  activeLayer === 'power'
                    ? 'rgba(201,162,77,0.10)'
                    : 'rgba(255,255,255,0.02)'
                }
                stroke={
                  activeLayer === 'power'
                    ? '#D4AF37'
                    : 'rgba(255,255,255,0.14)'
                }
                strokeWidth={activeLayer === 'power' ? '1.8' : '1'}
                className="cursor-pointer transition-all"
                onClick={() => setActiveLayer('power')}
              />
              <text
                x="64"
                y="258"
                fill={activeLayer === 'power' ? '#E8CA7A' : '#94A3B8'}
                fontSize="11"
                fontFamily="monospace"
                fontWeight="700"
              >
                04 // GENERATOR, ATS &amp; ONLINE UPS
              </text>
              {/* Generator -> ATS -> UPS Power Chain */}
              <g onClick={() => setActiveLayer('power')} className="cursor-pointer">
                <rect x="66" y="280" width="84" height="66" rx="5" fill="#121A24" stroke={activeLayer === 'power' ? '#D4AF37' : 'rgba(255,255,255,0.2)'} />
                <text x="80" y="317" fill="#E2E8F0" fontSize="10" fontFamily="monospace">GENSET</text>

                <rect x="176" y="280" width="66" height="66" rx="5" fill="#121A24" stroke={activeLayer === 'power' ? '#D4AF37' : 'rgba(255,255,255,0.2)'} />
                <text x="190" y="317" fill="#E2E8F0" fontSize="10" fontFamily="monospace">ATS/MDB</text>

                <rect x="268" y="280" width="70" height="66" rx="5" fill="#121A24" stroke={activeLayer === 'power' ? '#D4AF37' : 'rgba(255,255,255,0.2)'} />
                <text x="284" y="317" fill="#E2E8F0" fontSize="10" fontFamily="monospace">UPS 0ms</text>

                <path
                  d="M 150 313 L 176 313 M 242 313 L 268 313 M 303 280 L 303 190"
                  fill="none"
                  stroke={activeLayer === 'power' ? '#D4AF37' : 'rgba(148,163,184,0.28)'}
                  strokeWidth={activeLayer === 'power' ? '2.5' : '1.2'}
                  filter={activeLayer === 'power' ? 'url(#goldGlow)' : undefined}
                />
              </g>

              {/* 4. CCTV & Security NOC Zone (Bottom-Right) */}
              <rect
                x="374"
                y="234"
                width="298"
                height="138"
                rx="6"
                fill={
                  activeLayer === 'cctv'
                    ? 'rgba(201,162,77,0.10)'
                    : 'rgba(255,255,255,0.02)'
                }
                stroke={
                  activeLayer === 'cctv'
                    ? '#D4AF37'
                    : 'rgba(255,255,255,0.14)'
                }
                strokeWidth={activeLayer === 'cctv' ? '1.8' : '1'}
                className="cursor-pointer transition-all"
                onClick={() => setActiveLayer('cctv')}
              />
              <text
                x="390"
                y="258"
                fill={activeLayer === 'cctv' ? '#E8CA7A' : '#94A3B8'}
                fontSize="11"
                fontFamily="monospace"
                fontWeight="700"
              >
                02 // CCTV, ACCESS &amp; SECURITY NOC
              </text>
              <g onClick={() => setActiveLayer('cctv')} className="cursor-pointer">
                <rect x="440" y="284" width="166" height="62" rx="6" fill="#121A24" stroke={activeLayer === 'cctv' ? '#D4AF37' : 'rgba(255,255,255,0.2)'} />
                <text x="468" y="319" fill="#E2E8F0" fontSize="10" fontFamily="monospace">
                  4K NVR &amp; ACCESS NOC
                </text>
                {/* Perimeter Camera Nodes */}
                {[
                  [392, 290],
                  [652, 290],
                  [652, 352],
                  [392, 352],
                ].map(([cx, cy], idx) => (
                  <g key={idx}>
                    <line
                      x1={cx}
                      y1={cy}
                      x2="523"
                      y2="315"
                      stroke={activeLayer === 'cctv' ? '#D4AF37' : 'rgba(148,163,184,0.2)'}
                      strokeWidth={activeLayer === 'cctv' ? '1.6' : '1'}
                      strokeDasharray="3 3"
                    />
                    <circle
                      cx={cx}
                      cy={cy}
                      r="6"
                      fill={activeLayer === 'cctv' ? '#D4AF37' : '#1E293B'}
                      stroke="#E8CA7A"
                      strokeWidth="1"
                    />
                  </g>
                ))}
              </g>

              {/* Interactive Pulse Hotspot Badges */}
              {[
                { id: 'networking' as ServiceId, x: 332, y: 66, num: '01' },
                { id: 'cctv' as ServiceId, x: 648, y: 252, num: '02' },
                { id: 'hvac' as ServiceId, x: 648, y: 66, num: '03' },
                { id: 'power' as ServiceId, x: 332, y: 252, num: '04' },
              ].map((spot) => {
                const isSelected = activeLayer === spot.id;
                return (
                  <g
                    key={spot.id}
                    onClick={() => setActiveLayer(spot.id)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={spot.x}
                      cy={spot.y}
                      r={isSelected ? '15' : '12'}
                      fill={isSelected ? '#D4AF37' : '#182230'}
                      stroke="#D4AF37"
                      strokeWidth="1.5"
                    />
                    <text
                      x={spot.x}
                      y={spot.y + 4}
                      textAnchor="middle"
                      fill={isSelected ? '#0B1117' : '#E8CA7A'}
                      fontSize="10"
                      fontFamily="monospace"
                      fontWeight="800"
                    >
                      {spot.num}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="flex items-center justify-between border-t border-white/10 pt-3 text-[11px] text-slate-400">
              <span>
                {lang === 'ar'
                  ? 'انقر على أي غرفة أو رقم على المخطط للتبديل'
                  : 'Click any room or numbered node to inspect layer'}
              </span>
              <span className="font-mono text-[#E8CA7A]">4/4 SYSTEMS</span>
            </div>
          </div>

          {/* Technical Inspector Panel */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#121A24] p-6 shadow-2xl sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-lg bg-[#C9A24D]/15 px-3 py-1 text-xs font-bold text-[#E8CA7A]">
                  <CurrentIcon className="h-4 w-4" aria-hidden="true" />
                  <span>{current.code}</span>
                </span>
                <span className="text-xs font-medium text-slate-400">
                  {lang === 'ar' ? 'نطاق التغطية' : 'Blueprint Scope'}
                </span>
              </div>

              <h3 className="mt-4 text-xl font-extrabold text-white sm:text-2xl">
                {current.label[lang]}
              </h3>
              <p className="mt-1.5 text-xs font-semibold text-[#E8CA7A]">
                {current.zone[lang]}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {current.role[lang]}
              </p>

              {/* Standards */}
              <div className="mt-6">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {lang === 'ar' ? 'المعايير المعتمدة في التنفيذ' : 'Execution Standards'}
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {current.standards.map((std) => (
                    <span
                      key={std}
                      dir="ltr"
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-bold text-[#E8CA7A]"
                    >
                      {std}
                    </span>
                  ))}
                </div>
              </div>

              {/* Deliverables */}
              <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5 text-sm">
                {current.deliverables.map((del, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-slate-200">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]"
                      aria-hidden="true"
                    />
                    <span>{del[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Dual Deep Links */}
            <div className="mt-7 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={handleRequestLayer}
                className="min-h-11 inline-flex items-center justify-center gap-1.5 rounded-xl bg-gold-shimmer px-4 py-2.5 text-xs font-extrabold text-[#0B1117] shadow-md transition-all hover:brightness-105 active:scale-[0.98] sm:text-sm"
              >
                <span>{lang === 'ar' ? 'اطلب عرض سعر' : 'Request Quote'}</span>
                <ArrowIcon className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onSelectServiceAndGo(current.id)}
                className="min-h-11 inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:border-[#C9A24D]/50 hover:bg-white/10 sm:text-sm"
              >
                <span>{lang === 'ar' ? 'تفاصيل القسم' : 'Full Specs'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
