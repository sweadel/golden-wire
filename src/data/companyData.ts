import type {
  AmcPackage,
  ClientItem,
  CompanyInfo,
  EquipmentItem,
  FaqItem,
  FlukeTesterItem,
  LocalizedText,
  ServicePillar,
  ShowcaseCategory,
  ShowcaseItem,
} from '../types';

const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const COMPANY_INFO: CompanyInfo = {
  name: {
    ar: 'السلك الذهبي لتجارة المعدات الإلكترونية',
    en: 'Golden Wire Electronic Equipment Trading',
  },
  shortName: {
    ar: 'السلك الذهبي | Golden Wire',
    en: 'Golden Wire',
  },
  tagline: {
    ar: 'شركة أردنية رائدة في البنية التحتية للشبكات ومراكز البيانات، كاميرات المراقبة والتيار الخفيف، المكيفات المركزية والتبريد الدقيق (In-Room & In-Row Cooling)، والمولدات الكهربائية وأنظمة UPS.',
    en: 'Leading Jordanian engineering partner for enterprise networking & data centers, CCTV & low-current systems, central & precision HVAC (In-Room & In-Row Cooling), and electrical generators & UPS.',
  },
  generalManager: {
    ar: 'محمد جعارة — المدير العام',
    en: 'Mohamad Jaara — General Manager',
  },
  phoneDisplay: '+962 79 698 6219',
  phoneHref: '+962796986219',
  landlineDisplay: '06 582 0367',
  landlineHref: '+96265820367',
  whatsappNumber: '962796986219',
  email: 'moh.jaraa@goldenwire.net',
  profilePdfUrl: asset('assets/Golden_Wire_Company_Profile.pdf'),
  branches: [
    {
      label: { ar: 'الفرع الرئيسي — عمّان', en: 'Main Branch — Amman' },
      address: {
        ar: 'عمّان – الدوار السابع – مجمع طنوس التجاري 1 – الطابق الثاني – مكتب 205',
        en: 'Amman – 7th Circle – Tannous Commercial Complex 1 – 2nd Floor – Office 205',
      },
    },
    {
      label: { ar: 'فرع مادبا', en: 'Madaba Branch' },
      address: {
        ar: 'مادبا – شارع ماعين، الأردن',
        en: "Madaba – Ma'in Street, Jordan",
      },
    },
  ],
  workingHours: {
    ar: 'الأحد – الخميس: 9:00 صباحاً – 5:30 مساءً',
    en: 'Sun – Thu: 9:00 AM – 5:30 PM',
  },
  facebookUrl: 'https://www.facebook.com/profile.php?id=100089496614310',
  instagramUrl: 'https://www.instagram.com/golden_wire1',
  websiteUrl: 'https://goldenwire.net',
};

export const FLUKE_TESTING_SUITE: FlukeTesterItem[] = [
  {
    id: 'fluke-dsx8000',
    name: 'Fluke Networks DSX-8000',
    category: { ar: 'فحص واعتماد النحاس حتى Cat8', en: 'Cat6A / Cat8 CableAnalyzer™' },
    summary: {
      ar: 'اعتماد شامل لوصلات Cat6A و Cat7 و Cat8 حتى 2000 MHz مع تقارير قبول رسمية لكل منفذ.',
      en: 'Full copper certification up to Cat8 (2000 MHz) with official per-port pass reports.',
    },
  },
  {
    id: 'fluke-dsx5000',
    name: 'Fluke Networks DSX-5000',
    category: { ar: 'فحص واعتماد Cat6 / Cat6A', en: 'Cat6A CableAnalyzer™' },
    summary: {
      ar: 'اختبار سريع ومعتمد لشبكات Cat6 و Cat6A (حتى 1000 MHz) للمباني الإدارية والجامعات.',
      en: 'Rapid, standards-compliant Cat6 & Cat6A certification (1000 MHz) for enterprise campuses.',
    },
  },
  {
    id: 'fluke-linkiq',
    name: 'Fluke Networks LinkIQ™ (LiQ)',
    category: { ar: 'فحص الكابلات و PoE والشبكات', en: 'Cable+Network & PoE Tester' },
    summary: {
      ar: 'فحص أداء الكابلات حتى 10GBASE-T، تشخيص السويتشات، واختبار حمل الطاقة PoE+ بدقة ميدانية.',
      en: 'Verifies cable performance up to 10GBASE-T, switch diagnostics, and active PoE load testing.',
    },
  },
  {
    id: 'otdr-fiber',
    name: 'OTDR Fiber',
    category: { ar: 'فحص وتتبع أعطال الألياف الضوئية', en: 'Optical Time-Domain Reflectometer' },
    summary: {
      ar: 'تحليل مسار الألياف الضوئية (Tier-2) وتحديد موقع اللحامات والانحناءات والأعطال بدقة المتر.',
      en: 'Tier-2 optical fiber trace analysis pinpointing splice loss, bends, and faults to the meter.',
    },
  },
  {
    id: 'olts-fiber',
    name: 'OLTS Fiber',
    category: { ar: 'اعتماد فقد الإشارة الضوئية (Tier-1)', en: 'Optical Loss Test Set' },
    summary: {
      ar: 'قياس ثنائي الاتجاه لفقد الإدخال (Insertion Loss) وطول الألياف الضوئية لإصدار شهادات الاعتماد.',
      en: 'Bidirectional Tier-1 insertion loss and length certification for OM3/OM4/OS2 fiber links.',
    },
  },
];

export const TRUST_METRICS: {
  value: string;
  numericTarget?: number;
  suffix?: string;
  label: LocalizedText;
}[] = [
  {
    value: '9+',
    numericTarget: 9,
    suffix: '+',
    label: {
      ar: 'مؤسسات حكومية وجامعات وشركات كبرى تثق بنا',
      en: 'Major Jordanian Institutions & Universities Served',
    },
  },
  {
    value: 'DSX-8000',
    label: {
      ar: 'فحص واعتماد الكابلات بأحدث أجهزة Fluke Networks',
      en: 'Certified Field Testing via Fluke Networks',
    },
  },
  {
    value: '2',
    numericTarget: 2,
    suffix: '',
    label: {
      ar: 'فروع في عمّان ومادبا لتغطية كافة محافظات المملكة',
      en: 'Branches in Amman & Madaba Serving All of Jordan',
    },
  },
  {
    value: '100%',
    numericTarget: 100,
    suffix: '%',
    label: {
      ar: 'معاينة ميدانية مجانية وتوثيق As-Built كامل',
      en: 'Free Site Surveys & Full As-Built Documentation',
    },
  },
];

export const SERVICES: ServicePillar[] = [
  {
    id: 'networking',
    badge: { ar: 'الركيزة 01', en: 'Pillar 01' },
    title: {
      ar: 'شبكات الإنترنت والكابلات المهيكلة ومراكز البيانات',
      en: 'Networking, Structured Cabling & Data Centers',
    },
    shortTitle: {
      ar: 'الشبكات ومراكز البيانات',
      en: 'Networking & Data Centers',
    },
    tagline: {
      ar: 'تمديدات Cat6 إلى Cat8 وألياف ضوئية معتمدة بأجهزة Fluke Networks (DSX-8000 / DSX-5000 / LinkIQ / OTDR / OLTS)',
      en: 'Cat6–Cat8 & Fiber certified with Fluke Networks (DSX-8000, DSX-5000, LinkIQ, OTDR & OLTS)',
    },
    description: {
      ar: 'تصميم وتنفيذ شبكات الحاسوب والكابلات المهيكلة (Cat6 / Cat6A / Cat7 / Cat7A / Cat8 والألياف الضوئية) وتجهيز غرف الخوادم ومراكز البيانات ومراكز البيانات المصغرة (Micro Data Centers) بفريق لحام ألياف ضوئية متخصص واختبار شامل عبر منظومة أجهزة Fluke Networks (DSX-8000، DSX-5000، LinkIQ، OTDR Fiber، OLTS Fiber).',
      en: 'Turnkey design, supply, and implementation of Cat6 through Cat8 copper and fiber-optic structured cabling, Micro Data Centers, full server room engineering, fusion splicing (Fujikura & FITEL), and complete Fluke Networks certification (DSX-8000, DSX-5000, LinkIQ™, OTDR Fiber & OLTS Fiber).',
    },
    image: asset('assets/from-company/service-fiber-switches-hd.jpg'),
    imageAlt: {
      ar: 'سويتشات شبكات مؤسسية وتوصيلات الألياف الضوئية عالية السرعة',
      en: 'Enterprise network switches and high-speed fiber optic ports',
    },
    specs: [
      {
        ar: 'تمديد وتنسيق كابلات Cat6 / Cat6A / Cat7 / Cat8 والألياف الضوئية (Active & Passive)',
        en: 'Cat6 / Cat6A / Cat7 / Cat8 copper & Fiber Optic active and passive infrastructure',
      },
      {
        ar: 'تجهيز خزائن مراكز البيانات (Data Center & Micro Data Center) والترانكات والمواسير',
        en: 'Micro Data Center cabinets, floor/wall communication racks, trunks & conduits',
      },
      {
        ar: 'فريق متخصص في لحام الألياف الضوئية بأجهزة Fujikura FSM-70R+ و FITEL S178',
        en: 'Certified fiber fusion splicing team using Fujikura FSM-70R+ & FITEL S178',
      },
      {
        ar: 'اختبار واعتماد النحاس والألياف عبر Fluke Networks (DSX-8000، DSX-5000، LinkIQ، OTDR Fiber، OLTS Fiber)',
        en: 'Full copper & fiber testing via Fluke Networks (DSX-8000, DSX-5000, LinkIQ™, OTDR & OLTS Fiber)',
      },
    ],
    standards: ['Fluke DSX-8000 / 5000', 'Fluke LinkIQ™ (LiQ)', 'OTDR & OLTS Fiber', 'Fujikura & FITEL'],
    deliverables: [
      { ar: 'معاينة ميدانية مجانية ومخططات تنفيذية (Shop & As-Built)', en: 'Free Site Survey, Shop & As-Built Drawings' },
      { ar: 'تقارير فحص Fluke DSX-8000 لكل منفذ', en: 'Per-Port Fluke DSX-8000 Test Reports' },
      { ar: 'نظام ترقيم احترافي وصيانة وتنظيف مراكز البيانات', en: 'Labeling Scheme & Data Center Maintenance' },
    ],
    metricLabel: { ar: 'معيار الفحص المعتمد', en: 'Certification Standard' },
    metricValue: 'Fluke DSX-8000',
  },
  {
    id: 'cctv',
    badge: { ar: 'الركيزة 02', en: 'Pillar 02' },
    title: {
      ar: 'كاميرات المراقبة وأنظمة التيار الخفيف',
      en: 'CCTV Surveillance & Low-Current Systems',
    },
    shortTitle: {
      ar: 'كاميرات المراقبة والتيار الخفيف',
      en: 'CCTV & Low Current',
    },
    tagline: {
      ar: 'أنظمة مراقبة IP و Analog ذكية مع تغطية 360° ومراقبة 24/7',
      en: 'Smart IP & Analog CCTV, 360° coverage & enterprise low-current integration',
    },
    description: {
      ar: 'توريد وتركيب وبرمجة أنظمة كاميرات المراقبة الشبكية (IP CCTV) والتناظرية (Analog) عالية الدقة مع رؤية ليلية وتغطية شاملة 360° وتنبيهات الحركة، إضافة إلى أنظمة التحكم بالدخول والتيار الخفيف المتكاملة للمؤسسات والمباني التجارية.',
      en: 'Supply, installation, and programming of IP and Analog CCTV surveillance systems featuring night vision, 360° panoramic coverage, motion alerts, remote mobile monitoring, and integrated low-current security systems.',
    },
    image: asset('assets/from-company/service-cctv-systems.jpg'),
    imageAlt: {
      ar: 'أنظمة كاميرات المراقبة الشبكية والتيار الخفيف',
      en: 'Enterprise IP and Analog CCTV surveillance systems',
    },
    specs: [
      {
        ar: 'توريد وتركيب وبرمجة كاميرات IP و Analog بدقة 4K ورؤية ليلية وتغطية 360°',
        en: '4K IP & Analog cameras with night vision, 360° panoramic views & motion detection',
      },
      {
        ar: 'ربط مباشر على الهواتف والأجهزة اللوحية وغرف المراقبة مع تخزين محلي وسحابي',
        en: '24/7 remote mobile/tablet viewing, instant alerts, and local/cloud NVR storage',
      },
      {
        ar: 'أنظمة التحكم بالأبواب (Access Control)، الحضور والانصراف، والبدالات الشبكية',
        en: 'Biometric & RFID access control, time attendance, and IP telephony systems',
      },
      {
        ar: 'تمديدات تيار خفيف منظمة وموثقة للمؤسسات الحكومية والجامعات والمباني التجارية',
        en: 'Clean, documented low-current cabling for government, campuses, and enterprises',
      },
    ],
    standards: ['IP & Analog CCTV', 'ONVIF / PoE+', '360° Night Vision', '24/7 Mobile View'],
    deliverables: [
      { ar: 'دراسة زوايا التغطية دون نقاط عمياء', en: 'Zero-Blind-Spot Coverage Study' },
      { ar: 'برمجة الصلاحيات والمراقبة عن بُعد', en: 'Secure Remote & Mobile Monitoring Setup' },
      { ar: 'تدريب الفريق وعقود صيانة وقائية', en: 'Operator Training & Preventive Maintenance' },
    ],
    metricLabel: { ar: 'التغطية والمراقبة', en: 'Coverage & Monitoring' },
    metricValue: '4K • 24/7',
  },
  {
    id: 'hvac',
    badge: { ar: 'الركيزة 03', en: 'Pillar 03' },
    title: {
      ar: 'المكيفات المركزية وتكييف مراكز البيانات',
      en: 'Central HVAC & Data Center Precision Cooling',
    },
    shortTitle: {
      ar: 'المكيفات المركزية',
      en: 'Central HVAC',
    },
    tagline: {
      ar: 'تكييف مركزي عالي الكفاءة وحلول التبريد الدقيق In-Room Cooling و In-Row Cooling لمراكز البيانات',
      en: 'High-efficiency central HVAC plus In-Room Cooling & In-Row Cooling for Data Centers',
    },
    description: {
      ar: 'دراسة الأحمال الحرارية وتوريد وتركيب أنظمة التكييف المركزي (VRF / VRV، الباكج، التكييف المخفي Ducted Split) وحلول التبريد الدقيق لمراكز البيانات بنظامي In-Room Cooling (وحدات CRAC المحيطية) و In-Row Cooling (التبريد بين الصفوف للأحمال عالية الكثافة).',
      en: 'Thermal load engineering, supply, and installation of VRF/VRV central air conditioning, package/ducted systems, and 24/7 Data Center precision cooling covering both In-Room Cooling (perimeter CRAC) and In-Row Cooling (close-coupled high-density thermal control).',
    },
    image: asset('assets/from-company/project-07-hhh.jpg'),
    imageAlt: {
      ar: 'تكييف دقيق لمركز بيانات بوحدات Vertiv Liebert CW واحتواء الممر البارد',
      en: 'Enterprise data center cold-aisle containment with Vertiv Liebert CW precision HVAC units',
    },
    specs: [
      {
        ar: 'أنظمة التكييف المركزي المتغير (VRF / VRV) الموفرة للطاقة بتقنية Inverter',
        en: 'Energy-saving Inverter VRF/VRV multi-zone central air conditioning systems',
      },
      {
        ar: 'أنظمة التبريد الدقيق لمراكز البيانات بنظامي In-Room Cooling (CRAC) و In-Row Cooling للعمل 24/7',
        en: '24/7 Data Center precision thermal control: In-Room Cooling (CRAC) & In-Row Cooling',
      },
      {
        ar: 'أعمال مجاري الهواء (Ductwork) والعزل الحراري والصوتي وموازنة تدفق الهواء',
        en: 'Insulated ductwork fabrication, grilles, acoustic lining, and air balancing',
      },
      {
        ar: 'برامج صيانة وقائية دورية للحفاظ على كفاءة التبريد وإطالة عمر الوحدات',
        en: 'Scheduled preventive maintenance to maximize uptime and energy efficiency',
      },
    ],
    standards: ['In-Room Cooling', 'In-Row Cooling', 'Inverter VRF/VRV', 'ASHRAE TC 9.9'],
    deliverables: [
      { ar: 'حساب الأحمال الحرارية للمنشأة وغرف السيرفرات', en: 'Facility & Server Room Thermal Load Study' },
      { ar: 'مخططات الدكت وتوزيع مخارج الهواء', en: 'Ducting & Airflow Distribution Plans' },
      { ar: 'اختبار التبريد وموازنة التدفق والتشغيل', en: 'Testing, Commissioning & Air Balancing' },
    ],
    metricLabel: { ar: 'التبريد الدقيق', en: 'Precision Cooling' },
    metricValue: 'In-Room / In-Row',
  },
  {
    id: 'power',
    badge: { ar: 'الركيزة 04', en: 'Pillar 04' },
    title: {
      ar: 'المولدات الكهربائية وأنظمة الطاقة الاحتياطية (UPS)',
      en: 'Electrical Generators, Panels & UPS Systems',
    },
    shortTitle: {
      ar: 'المولدات وأنظمة UPS',
      en: 'Generators & UPS',
    },
    tagline: {
      ar: 'مولدات صناعية ولوحات توزيع رئيسية وأنظمة UPS لاستمرارية بلا انقطاع',
      en: 'Industrial diesel generators, MDB/ATS panels & zero-transfer UPS backup power',
    },
    description: {
      ar: 'توريد وتركيب وتشغيل المولدات الكهربائية الصناعية (مثل Cummins و Perkins) داخل غرف مجهزة أو كواتم صوت، تجميع لوحات التوزيع والتحويل الأوتوماتيكي (MDB / ATS)، وأنظمة UPS و PDU لمراكز البيانات والأحمال الحساسة.',
      en: 'Turnkey supply and installation of industrial diesel generators (including Cummins & Perkins), custom main distribution & ATS panels, and Online Double-Conversion UPS & rack PDU systems for uninterrupted operations.',
    },
    image: asset('assets/from-company/project-16-tumuy.jpg'),
    imageAlt: {
      ar: 'توريد وتركيب مولد كهربائي صناعي Cummins داخل غرفة مجهزة',
      en: 'Industrial Cummins backup power generator installation in dedicated room',
    },
    specs: [
      {
        ar: 'توريد وتركيب مولدات كهربائية صناعية وتجارية (Cummins / Perkins) مع تجهيز الغرف',
        en: 'Commercial & industrial diesel generators (Cummins / Perkins) & room preparation',
      },
      {
        ar: 'تصميم وتجميع لوحات التوزيع الرئيسية (MDB) ولوحات التحويل الأوتوماتيكي (ATS)',
        en: 'Custom Main Distribution Boards (MDB) and Automatic Transfer Switch (ATS) panels',
      },
      {
        ar: 'أنظمة UPS أونلاين وتمديدات الطاقة الاحتياطية (UPS/PDU) لخزائن الخوادم',
        en: 'Online Double-Conversion UPS systems and redundant rack PDU power cabling',
      },
      {
        ar: 'اختبارات التشغيل والتحميل مع عقود الصيانة الدورية والاستجابة الفنية',
        en: 'Full load commissioning tests and preventive maintenance service contracts',
      },
    ],
    standards: ['Cummins & Perkins', 'MDB / ATS Panels', 'Online UPS / PDU', 'ISO 8528'],
    deliverables: [
      { ar: 'دراسة الأحمال الكهربائية وتحديد القدرة المناسبة', en: 'Electrical Load & Capacity Sizing Study' },
      { ar: 'توريد وتركيب وتشغيل تجريبي تحت الحمل', en: 'Turnkey Installation & Load Commissioning' },
      { ar: 'كفالة معتمدة وخدمة صيانة وقائية مستمرة', en: 'Certified Warranty & Preventive SLA Support' },
    ],
    metricLabel: { ar: 'زمن التحويل لأنظمة UPS', en: 'UPS Transfer Time' },
    metricValue: '0 ms',
  },
];

export const SHOWCASE_CATEGORIES: { id: ShowcaseCategory | 'all'; label: LocalizedText }[] = [
  { id: 'all', label: { ar: 'جميع المشاريع', en: 'All Projects' } },
  { id: 'datacenter', label: { ar: 'مراكز البيانات', en: 'Data Centers' } },
  { id: 'cabling', label: { ar: 'الشبكات وفحص Fluke', en: 'Cabling & Fluke' } },
  { id: 'hvac', label: { ar: 'التكييف الدقيق', en: 'Precision HVAC' } },
  { id: 'power', label: { ar: 'المولدات واللوحات', en: 'Generators & Power' } },
];

export const BEFORE_AFTER_SHOWCASE = {
  beforeImage: asset('assets/from-company/project-04-7itg.jpg'),
  afterImage: asset('assets/from-company/project-01-micro-datacenter.jpg'),
  beforeLabel: { ar: 'مرحلة التأسيس والتمديد الداخلي', en: 'Internal Wiring & Build Phase' },
  afterLabel: { ar: 'التسليم النهائي والتشغيل الذكي', en: 'Commissioned Turnkey Handover' },
  title: {
    ar: 'تحوّل البنية التحتية: من التأسيس الداخلي إلى مركز بيانات مصغر جاهز للتشغيل',
    en: 'Infrastructure Transformation: From Internal Cabling Build to Turnkey Micro Data Center',
  },
  subtitle: {
    ar: 'اسحب المؤشر لمقارنة مرحلة تمديد الكابلات والتجهيز الداخلي مع النتيجة النهائية بعد التشغيل والاختبار المعتمد.',
    en: 'Drag the slider to compare the internal dual-pathway cabling build against the finished, commissioned Micro Data Center.',
  },
};

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'project-07',
    category: 'hvac',
    title: {
      ar: 'تكييف دقيق واحتواء الممر البارد لمركز بيانات (Vertiv Liebert)',
      en: 'Enterprise Data Center Precision Cooling & Cold-Aisle Containment',
    },
    summary: {
      ar: 'تجهيز مركز بيانات متكامل بوحدات التكييف الدقيق Vertiv Liebert CW واحتواء الممر البارد ومسارات الألياف الضوئية العلوية.',
      en: 'Full enterprise Data Center environment featuring Vertiv Liebert CW precision CRAC cooling, cold-aisle containment, and overhead fiber raceways.',
    },
    challenge: {
      ar: 'الحفاظ على درجة حرارة ورطوبة ثابتة 24/7 لصفوف خوادم عالية الكثافة مع فصل تام بين الهواء البارد والساخن.',
      en: 'Maintaining strict 24/7 thermal and humidity tolerances for high-density server rows with complete hot/cold aisle separation.',
    },
    solution: {
      ar: 'تكامل وحدات تبريد دقيق Vertiv Liebert CW مع نظام احتواء الممر البارد ومسارات علوية منفصلة لكابلات الألياف والطاقة.',
      en: 'Integrated Vertiv Liebert CW precision cooling units with cold-aisle containment doors and segregated overhead fiber/power trays.',
    },
    standardsUsed: ['Vertiv Liebert CW', 'Cold-Aisle Containment', 'ASHRAE TC 9.9', 'Overhead Fiber Tray'],
    date: { ar: 'مراكز البيانات والتبريد', en: 'Data Center & Precision HVAC' },
    location: { ar: 'الأردن', en: 'Jordan' },
    image: asset('assets/from-company/project-07-hhh.jpg'),
    imageAlt: {
      ar: 'مركز بيانات مجهز بوحدات التكييف الدقيق Vertiv Liebert CW واحتواء الممر البارد',
      en: 'Enterprise Data Center cold-aisle containment with Vertiv Liebert CW precision HVAC units',
    },
    tags: [
      { ar: 'تكييف دقيق CRAC', en: 'Precision Cooling' },
      { ar: 'مركز بيانات', en: 'Data Center' },
    ],
    sourceUrl: 'https://www.facebook.com/profile.php?id=100089496614310',
  },
  {
    id: 'project-06',
    category: 'datacenter',
    title: {
      ar: 'صف خزائن مركز بيانات متكامل (Schneider Electric) مع أرضية مرتفعة',
      en: 'Full Row Schneider Electric Data Center Cabinets & Raised Floor',
    },
    summary: {
      ar: 'توريد وتثبيت صف متكامل من خزائن Schneider Electric ذات الأبواب الزجاجية فوق أرضية مرتفعة مع مراقبة CCTV داخلية.',
      en: 'Turnkey installation of a full row of glass-door Schneider Electric server cabinets over raised flooring with ceiling dome surveillance.',
    },
    challenge: {
      ar: 'إنشاء غرفة خوادم مؤسسية قابلة للتوسع مع توزيع هواء تبريد أسفل الأرضية المرتفعة وحماية فيزيائية ومراقبة شاملة.',
      en: 'Building a scalable institutional server room with under-floor pressurized cooling airflow, physical security, and full dome CCTV coverage.',
    },
    solution: {
      ar: 'تركيب صف خزائن Schneider Electric بمحاذاة هندسية دقيقة فوق الأرضية المرتفعة وربطها بكاميرات مراقبة وإنارة متوازنة.',
      en: 'Aligned a full row of Schneider Electric racks on raised flooring with integrated ceiling dome surveillance and structured under-floor feeds.',
    },
    standardsUsed: ['Schneider Electric', 'Raised Floor', 'TIA-942', 'Dome CCTV'],
    date: { ar: 'مشاريع مراكز البيانات', en: 'Enterprise Data Center' },
    location: { ar: 'عمّان، الأردن', en: 'Amman, Jordan' },
    image: asset('assets/from-company/project-06-h-1.jpg'),
    imageAlt: {
      ar: 'صف خزائن Schneider Electric لمركز بيانات مع أرضية مرتفعة',
      en: 'Schneider Electric full row of glass-door Data Center cabinets with raised floor',
    },
    tags: [
      { ar: 'خزائن Schneider', en: 'Schneider Racks' },
      { ar: 'أرضية مرتفعة', en: 'Raised Floor' },
    ],
    sourceUrl: 'https://www.facebook.com/profile.php?id=100089496614310',
  },
  {
    id: 'project-01',
    category: 'datacenter',
    title: {
      ar: 'تشغيل وحدة مركز بيانات مصغر (Micro Data Center)',
      en: 'Turnkey Micro Data Center Cabinet Deployment',
    },
    summary: {
      ar: 'تنفيذ وتشغيل وحدة مركز بيانات مصغر متكاملة بشاشة تحكم ذكية وإضاءة داخلية وتبريد وإدارة طاقة مدمجة.',
      en: 'Complete turnkey Micro Data Center installation equipped with integrated smart monitoring display, cooling, and internal power management.',
    },
    challenge: {
      ar: 'توفير بيئة خوادم مؤمّنة بالكامل (طاقة، تبريد، مراقبة بيئية) داخل مساحة مكتبية محدودة دون الحاجة لبناء غرفة سيرفرات تقليدية مكلفة.',
      en: 'Delivering a fully protected server environment (power, cooling, environmental monitoring) inside limited office floor space without costly civil construction.',
    },
    solution: {
      ar: 'توريد وتركيب خزانة Micro Data Center مغلقة مزودة بشاشة تحكم ذكية، وحدات UPS/PDU مدمجة، مسارات كابلات منفصلة للطاقة والبيانات، واختبار شامل للتشغيل.',
      en: 'Supplied and commissioned a sealed Micro Data Center with touchscreen environmental telemetry, redundant UPS/PDU, separated power/data trays, and full load testing.',
    },
    standardsUsed: ['Micro Data Center', 'UPS/PDU Redundancy', 'Smart Monitoring', 'As-Built Handover'],
    date: { ar: 'مشاريع السلك الذهبي', en: 'Golden Wire Field Project' },
    location: { ar: 'الأردن', en: 'Jordan' },
    image: asset('assets/from-company/project-01-micro-datacenter.jpg'),
    imageAlt: {
      ar: 'تنفيذ وتشغيل وحدة مركز بيانات مصغر بشاشة تحكم',
      en: 'Turnkey Micro Data Center cabinet installation with integrated monitoring display',
    },
    tags: [
      { ar: 'مركز بيانات مصغر', en: 'Micro Data Center' },
      { ar: 'تسليم مفتاح', en: 'Turnkey' },
    ],
    sourceUrl: 'https://www.facebook.com/profile.php?id=100089496614310',
  },
  {
    id: 'project-14',
    category: 'cabling',
    title: {
      ar: 'فحص واعتماد نقاط الشبكة بجهاز Fluke DSX-8000',
      en: 'Live Field Certification With Fluke Networks DSX-8000',
    },
    summary: {
      ar: 'اختبار واعتماد نقاط الشبكة ميدانياً باستخدام جهاز Fluke Networks DSX-8000 لضمان مطابقة الأداء وإصدار تقارير رسمية.',
      en: 'On-site certification testing of every network drop using Fluke Networks DSX-8000 with full compliance handover reports.',
    },
    challenge: {
      ar: 'التأكد من خلو جميع الوصلات من أخطاء التوصيل أو ضعف الإشارة قبل تسليم المشروع لجهة مؤسسية تطلب اعتماداً موثقاً.',
      en: 'Verifying zero wiring faults, return-loss compliance, and full channel bandwidth for an institutional client requiring certified handover.',
    },
    solution: {
      ar: 'فحص 100% من نقاط المشروع ميدانياً بجهاز Fluke DSX-8000 المعاير وتسليم ملف تقارير PDF كامل ومختوم لكل منفذ.',
      en: 'Certified 100% of installed links on-site using calibrated Fluke Networks DSX-8000 and delivered per-port pass reports.',
    },
    standardsUsed: ['Fluke DSX-8000', '100% Pass Certification', 'TIA Cat6A/Cat8'],
    date: { ar: 'اختبارات الجودة الميدانية', en: 'Field QA Certification' },
    location: { ar: 'الأردن', en: 'Jordan' },
    image: asset('assets/from-company/project-14-ojihg.jpg'),
    imageAlt: {
      ar: 'فحص واعتماد نقاط الشبكة ميدانياً بجهاز Fluke Networks DSX-8000',
      en: 'Live field certification of structured cabling using Fluke Networks DSX-8000',
    },
    tags: [
      { ar: 'فحص Fluke', en: 'Fluke DSX-8000' },
      { ar: 'ضمان جودة', en: 'QA Certified' },
    ],
    sourceUrl: 'https://www.facebook.com/profile.php?id=100089496614310',
  },
  {
    id: 'project-13',
    category: 'cabling',
    title: {
      ar: 'تنسيق وتجميع كابلات الشبكة عالية الكثافة (Cat6A/Cat7)',
      en: 'High-Density Cat6A/Cat7 Structured Cabling Dressing',
    },
    summary: {
      ar: 'تنسيق وتنظيم كابلات الشبكة عالية الكثافة بدقة هندسية فائقة مع ربط احترافي على لوحات التوزيع (Patch Panels).',
      en: 'Precision-combed high-density Cat6A/Cat7 structured cabling harness terminated neatly into horizontal patch panels.',
    },
    challenge: {
      ar: 'تجميع مئات نقاط الشبكة عالية الكثافة داخل خزانة واحدة مع منع التداخل الكهرومغناطيسي وتسهيل الصيانة المستقبلية.',
      en: 'Managing hundreds of high-density copper drops inside a single cabinet while preventing alien crosstalk and keeping every port serviceable.',
    },
    solution: {
      ar: 'تمشيط وتجميع الحزم بأربطة فيلكرو قياسية (Velcro) دون شد زائد، فصل تام بين مسارات البيانات والطاقة، وترقيم صناعي موحّد لكل منفذ.',
      en: 'Combed bundles secured with zero-crush Velcro ties, strict power/data separation, and permanent industrial port labeling.',
    },
    standardsUsed: ['Cat6A / Cat7', 'TIA/EIA-568', 'ISO/IEC 11801', 'Industrial Labeling'],
    date: { ar: 'مشاريع الشبكات المهيكلة', en: 'Structured Cabling' },
    location: { ar: 'عمّان، الأردن', en: 'Amman, Jordan' },
    image: asset('assets/from-company/project-13-oiuh.jpg'),
    imageAlt: {
      ar: 'تنسيق وتجميع كابلات الشبكة عالية الكثافة بدقة هندسية',
      en: 'High-density Cat6A/Cat7 structured cabling combed and dressed into patch panels',
    },
    tags: [
      { ar: 'كابلات مهيكلة', en: 'Structured Cabling' },
      { ar: 'Cat6A / Cat7', en: 'Cat6A / Cat7' },
    ],
    sourceUrl: 'https://www.facebook.com/profile.php?id=100089496614310',
  },
  {
    id: 'project-05',
    category: 'datacenter',
    title: {
      ar: 'توصيلات الألياف الضوئية داخل غرفة الخوادم',
      en: 'OM3/OM4 Fiber Optic Patching Inside Data Center',
    },
    summary: {
      ar: 'مهندس السلك الذهبي أثناء تنفيذ توصيلات الألياف الضوئية عالية السرعة داخل خزائن الخوادم وفق المعايير العالمية.',
      en: 'Golden Wire certified engineer performing high-speed OM3/OM4 fiber optic patching inside an enterprise Data Center.',
    },
    challenge: {
      ar: 'ربط خزائن التوزيع الرئيسية بسرعات 10G/40G دون انحناءات ضارة بالألياف أو فقد في الإشارة الضوئية.',
      en: 'Interconnecting core distribution racks at 10G/40G throughput while maintaining strict bend-radius limits and minimal optical attenuation.',
    },
    solution: {
      ar: 'تنفيذ لحام وتوصيل الألياف الضوئية OM3/OM4 بأجهزة Fujikura و FITEL مع إدارة دقيقة لمسارات الباتش كورد واختبار الفقد الضوئي لكل مسار.',
      en: 'Precision OM3/OM4 fiber splicing with Fujikura & FITEL splicers, dedicated bend-radius management trays, and optical loss certification.',
    },
    standardsUsed: ['OM3/OM4 Fiber', 'Fujikura FSM-70R+', 'FITEL S178', 'TIA-942'],
    date: { ar: 'فريق السلك الذهبي', en: 'Golden Wire Engineering Team' },
    location: { ar: 'عمّان، الأردن', en: 'Amman, Jordan' },
    image: asset('assets/from-company/project-05-fr.jpg'),
    imageAlt: {
      ar: 'مهندس السلك الذهبي أثناء تنفيذ توصيلات الألياف الضوئية',
      en: 'Golden Wire engineer performing OM3/OM4 fiber optic patching inside a Data Center',
    },
    tags: [
      { ar: 'ألياف ضوئية', en: 'Fiber Optic' },
      { ar: 'فريق معتمد', en: 'Certified Team' },
    ],
    sourceUrl: 'https://www.facebook.com/profile.php?id=100089496614310',
  },
  {
    id: 'project-16',
    category: 'power',
    title: {
      ar: 'توريد وتركيب مولد كهربائي صناعي (Cummins)',
      en: 'Industrial Cummins Backup Generator Installation',
    },
    summary: {
      ar: 'توريد وتركيب وتشغيل مولد كهربائي صناعي Cummins داخل غرفة مولدات مجهزة لتأمين استمرارية الطاقة للمنشأة.',
      en: 'Turnkey supply, installation, and commissioning of an industrial Cummins diesel backup generator in a dedicated plant room.',
    },
    challenge: {
      ar: 'تأمين تغذية كهربائية احتياطية فورية ومستقرة لكامل المنشأة مع تكييف وتهوية غرفة المولد وتقليل الاهتزازات.',
      en: 'Securing immediate, stable backup power for the entire facility while engineering proper plant-room exhaust, ventilation, and vibration isolation.',
    },
    solution: {
      ar: 'توريد وتركيب مولد Cummins صناعي على قواعد مانعة للاهتزاز مع ربطه بلوحة تحويل أوتوماتيكي (ATS) وإجراء اختبار تحميل كامل.',
      en: 'Installed an industrial Cummins diesel generator on anti-vibration mounts, integrated with an ATS panel, and completed full load commissioning.',
    },
    standardsUsed: ['Cummins Diesel', 'ISO 8528', 'ATS Auto-Transfer', 'Load Commissioning'],
    date: { ar: 'مشاريع الطاقة والمولدات', en: 'Backup Power Projects' },
    location: { ar: 'الأردن', en: 'Jordan' },
    image: asset('assets/from-company/project-16-tumuy.jpg'),
    imageAlt: {
      ar: 'توريد وتركيب مولد كهربائي صناعي Cummins داخل غرفة مجهزة',
      en: 'Industrial Cummins backup power generator installation in dedicated room',
    },
    tags: [
      { ar: 'مولدات Cummins', en: 'Cummins Generator' },
      { ar: 'طاقة احتياطية', en: 'Backup Power' },
    ],
    sourceUrl: 'https://www.facebook.com/profile.php?id=100089496614310',
  },
  {
    id: 'project-19',
    category: 'power',
    title: {
      ar: 'تجميع لوحة قواطع وتحويل أوتوماتيكي (ATS / MDB)',
      en: 'Industrial Electrical Breaker & ATS Distribution Panel',
    },
    summary: {
      ar: 'تجميع وتوصيل لوحة قواطع صناعية ولوحة تحويل أوتوماتيكي ATS بمسارات منظمة ومعايير حماية كهربائية عالية.',
      en: 'Precision industrial breaker and ATS transfer distribution panel assembly engineered to strict electrical safety standards.',
    },
    challenge: {
      ar: 'توزيع الأحمال الحساسة والتجارية بأمان تام مع حماية ضد ارتفاع التيار وسهولة تتبع القواطع والأسلاك.',
      en: 'Safely distributing mixed commercial and critical IT loads with overcurrent protection and clear circuit traceability.',
    },
    solution: {
      ar: 'تجميع لوحة ATS/MDB احترافية بمسارات كابلات (Trunking) منظمة، ترقيم كامل لكل قاطع ووصلة، وفحص عزل وحمل قبل التشغيل.',
      en: 'Built a clean ATS/MDB panel with slotted trunking, ferrule-labeled conductors, and full insulation/load verification.',
    },
    standardsUsed: ['IEC 61439', 'ATS / MDB', 'Circuit Labeling', 'Insulation Tested'],
    date: { ar: 'الأعمال الكهربائية', en: 'Electrical Engineering' },
    location: { ar: 'الأردن', en: 'Jordan' },
    image: asset('assets/from-company/project-19-electrical-ats-panel.jpg'),
    imageAlt: {
      ar: 'تجميع لوحة قواطع صناعية ولوحة تحويل أوتوماتيكي ATS',
      en: 'Industrial electrical breaker and ATS distribution panel assembly',
    },
    tags: [
      { ar: 'لوحات ATS / MDB', en: 'ATS / MDB Panel' },
      { ar: 'سلامة صناعية', en: 'Industrial Safety' },
    ],
    sourceUrl: 'https://www.facebook.com/profile.php?id=100089496614310',
  },
  {
    id: 'project-08',
    category: 'cabling',
    title: {
      ar: 'تنظيم خزانة شبكات جدارية بوصلات قصيرة وألياف ضوئية',
      en: 'Wall-Mount Switch Cabinet With Short-Patch & Fiber Uplinks',
    },
    summary: {
      ar: 'تنسيق خزانة شبكات جدارية بسويتشات PoE ووصلات باتش قصيرة منتظمة مع خطوط ربط فايبر رئيسية.',
      en: 'Clean wall-mount network switch cabinet featuring short-length patch cords and dedicated fiber optic uplinks.',
    },
    challenge: {
      ar: 'تحويل خزانة فرعية مزدحمة إلى توزيع واضح وسهل الصيانة دون إعاقة منافذ السويتشات أو التهوية.',
      en: 'Keeping a compact floor-distribution wall cabinet uncluttered, maintainable, and fully ventilated.',
    },
    solution: {
      ar: 'استخدام وصلات قصيرة متناسقة الطول وترتيب أفقي متناظر بين لوحات التوزيع والسويتشات مع ترقيم كل منفذ.',
      en: 'Deployed matched-length short patch cords between alternating patch panels and PoE switches with full port labeling.',
    },
    standardsUsed: ['Wall-Mount Cabinet', 'Short-Patch Dressing', 'Fiber Uplinks'],
    date: { ar: 'الكابلات المهيكلة', en: 'Structured Cabling' },
    location: { ar: 'الأردن', en: 'Jordan' },
    image: asset('assets/from-company/project-08-hvg.jpg'),
    imageAlt: {
      ar: 'خزانة شبكات جدارية منظمة بوصلات باتش قصيرة وألياف ضوئية',
      en: 'Neat wall-mount network switch cabinet with dressed short-patch cords and fiber uplinks',
    },
    tags: [
      { ar: 'خزائن شبكات', en: 'Switch Cabinet' },
      { ar: 'تنظيم فائق', en: 'Clean Dressing' },
    ],
    sourceUrl: 'https://www.facebook.com/profile.php?id=100089496614310',
  },
  {
    id: 'project-12',
    category: 'power',
    title: {
      ar: 'تمديدات الطاقة الاحتياطية (UPS/PDU) خلف خزائن الخوادم',
      en: 'Redundant UPS & Rack PDU Power Distribution',
    },
    summary: {
      ar: 'تنظيم تمديدات الطاقة الاحتياطية ووحدات التغذية الكهربائية المزدوجة (UPS / PDU) لضمان استقرار الخوادم دون انقطاع.',
      en: 'Clean redundant rack power distribution and UPS cabling behind Data Center server cabinets for zero-downtime operation.',
    },
    challenge: {
      ar: 'منع انقطاع الخوادم عند صيانة أحد مصادر الطاقة أو حدوث تذبذب مفاجئ في التيار الكهربائي.',
      en: 'Eliminating single points of power failure during source maintenance or utility voltage disturbances.',
    },
    solution: {
      ar: 'تصميم وتنفيذ مساري طاقة مزدوجين (Dual-Feed A/B) عبر وحدات PDU عمودية مربوطة بأنظمة Online UPS مع تثبيت منظم لا يعيق تدفق هواء التبريد.',
      en: 'Implemented dual-feed A/B vertical rack PDUs backed by Online UPS systems with airflow-clear rear cable management.',
    },
    standardsUsed: ['Dual-Feed A/B PDU', 'Online UPS', 'Hot-Aisle Airflow'],
    date: { ar: 'طاقة مراكز البيانات', en: 'Data Center Power' },
    location: { ar: 'الأردن', en: 'Jordan' },
    image: asset('assets/from-company/project-12-nh.jpg'),
    imageAlt: {
      ar: 'تمديدات الطاقة الاحتياطية ووحدات التغذية الكهربائية خلف خزائن الخوادم',
      en: 'Redundant rack power distribution and UPS cabling inside a Data Center',
    },
    tags: [
      { ar: 'أنظمة UPS', en: 'UPS / PDU' },
      { ar: 'مراكز البيانات', en: 'Data Center' },
    ],
    sourceUrl: 'https://www.facebook.com/profile.php?id=100089496614310',
  },
  {
    id: 'project-15',
    category: 'datacenter',
    title: {
      ar: 'فريق السلك الذهبي أثناء تجهيز وفحص مركز البيانات',
      en: 'On-Site Data Center Commissioning by Golden Wire',
    },
    summary: {
      ar: 'فريقنا الهندسي بالزي الرسمي أثناء تجهيز وفحص خزائن مركز البيانات وتنفيذ اختبارات التشغيل النهائية في الموقع.',
      en: 'Uniformed Golden Wire field engineer commissioning enterprise Data Center cabinets on-site prior to handover.',
    },
    challenge: {
      ar: 'تنفيذ أعمال التركيب والتشغيل داخل منشأة حيوية وفق جدول زمني صارم ودون تعطيل الأنظمة القائمة.',
      en: 'Executing live cabinet installation and commissioning inside an active enterprise facility on a strict zero-downtime schedule.',
    },
    solution: {
      ar: 'تنفيذ منضبط عبر فريق السلك الذهبي المعتمد وفق خطة عمل (Method Statement) موثقة وتسليم الموقع جاهزاً للتشغيل الفوري.',
      en: 'Delivered by Golden Wire certified engineers following an approved installation method statement and structured QA sign-off.',
    },
    standardsUsed: ['Certified Engineers', 'Method Statement', 'Zero-Downtime Cutover'],
    date: { ar: 'فريق السلك الذهبي', en: 'Field Engineering' },
    location: { ar: 'عمّان، الأردن', en: 'Amman, Jordan' },
    image: asset('assets/from-company/project-15-s.jpg'),
    imageAlt: {
      ar: 'مهندس السلك الذهبي بالزي الرسمي أثناء تجهيز خزائن مركز البيانات',
      en: 'Certified Golden Wire engineer on-site commissioning a Data Center cabinet',
    },
    tags: [
      { ar: 'مراكز البيانات', en: 'Data Center' },
      { ar: 'تنفيذ ميداني', en: 'On-Site Team' },
    ],
    sourceUrl: 'https://www.facebook.com/profile.php?id=100089496614310',
  },
  {
    id: 'project-18',
    category: 'power',
    title: {
      ar: 'تجهيز وتجميع لوحة توزيع وتحكم كهربائي رئيسية',
      en: 'Main Electrical Distribution & Control Panel Assembly',
    },
    summary: {
      ar: 'تجميع وتوصيل لوحة توزيع وتحكم كهربائي رئيسية بمسارات منظمة ومعايير سلامة وحماية صناعية عالية.',
      en: 'Precision assembly and wiring of a main electrical distribution and control board engineered to industrial safety standards.',
    },
    challenge: {
      ar: 'توزيع الأحمال الحساسة والتجارية بأمان تام مع حماية ضد ارتفاع التيار وسهولة تتبع القواطع والأسلاك.',
      en: 'Safely distributing mixed commercial and critical IT loads with overcurrent protection and clear circuit traceability.',
    },
    solution: {
      ar: 'تجميع لوحة MDB احترافية بمسارات كابلات (Trunking) منظمة، ترقيم كامل لكل قاطع ووصلة، وفحص عزل وحمل قبل التشغيل.',
      en: 'Built a clean MDB/control panel with slotted trunking, ferrule-labeled conductors, and full insulation/load verification.',
    },
    standardsUsed: ['IEC 61439', 'MDB / Control', 'Circuit Labeling', 'Insulation Tested'],
    date: { ar: 'الأعمال الكهربائية', en: 'Electrical Engineering' },
    location: { ar: 'الأردن', en: 'Jordan' },
    image: asset('assets/from-company/project-18-yu.jpg'),
    imageAlt: {
      ar: 'تجهيز وتجميع لوحة توزيع وتحكم كهربائي رئيسية',
      en: 'Main electrical distribution and control panel assembly with neat trunking',
    },
    tags: [
      { ar: 'لوحات كهربائية', en: 'MDB / Control Panel' },
      { ar: 'سلامة صناعية', en: 'Industrial Safety' },
    ],
    sourceUrl: 'https://www.facebook.com/profile.php?id=100089496614310',
  },
];

export const SHOWREEL_SLIDES = [
  {
    id: 'reel-1',
    image: asset('assets/from-company/project-07-hhh.jpg'),
    title: {
      ar: 'مراكز البيانات والتكييف الدقيق (Vertiv Liebert CW)',
      en: 'Enterprise Data Centers & Precision Cooling (Vertiv Liebert)',
    },
    subtitle: {
      ar: 'احتواء الممر البارد ومسارات الألياف الضوئية العلوية للعمل 24/7',
      en: 'Cold-aisle containment and overhead fiber raceways engineered for 24/7 uptime',
    },
    badge: 'Vertiv • ASHRAE',
  },
  {
    id: 'reel-2',
    image: asset('assets/from-company/service-fiber-switches-hd.jpg'),
    title: {
      ar: 'شبكات المؤسسات والألياف الضوئية عالية السرعة',
      en: 'High-Speed Enterprise Switches & Fiber Infrastructure',
    },
    subtitle: {
      ar: 'تصميم وتنفيذ Cat6A–Cat8 ولحام ألياف ضوئية بأجهزة Fujikura و FITEL',
      en: 'Cat6A–Cat8 cabling and precision fiber splicing via Fujikura & FITEL',
    },
    badge: '10G / 40G Fiber',
  },
  {
    id: 'reel-3',
    image: asset('assets/from-company/service-cabling-racks-hd.jpg'),
    title: {
      ar: 'تنظيم وهندسة خزائن الشبكات والكابلات المهيكلة',
      en: 'Precision Structured Cabling & Server Rack Engineering',
    },
    subtitle: {
      ar: 'اختبار واعتماد 100% من نقاط الشبكة بأجهزة Fluke Networks DSX-8000',
      en: '100% per-port field certification with Fluke Networks DSX-8000',
    },
    badge: 'Fluke DSX-8000',
  },
  {
    id: 'reel-4',
    image: asset('assets/from-company/service-cctv-systems.jpg'),
    title: {
      ar: 'أنظمة كاميرات المراقبة 4K والتيار الخفيف',
      en: '4K IP Surveillance & Integrated Low-Current Systems',
    },
    subtitle: {
      ar: 'مراقبة متواصلة 24/7، رؤية ليلية، تحكم بالدخول وربط آمن عن بُعد',
      en: '24/7 monitoring, night vision, access control, and encrypted remote viewing',
    },
    badge: '4K • ONVIF • 24/7',
  },
  {
    id: 'reel-5',
    image: asset('assets/from-company/project-01-micro-datacenter.jpg'),
    title: {
      ar: 'وحدات مراكز البيانات المصغرة (Micro Data Centers)',
      en: 'Turnkey Micro Data Center Cabinets',
    },
    subtitle: {
      ar: 'خزائن ذكية متكاملة بشاشة تحكم وتبريد وطاقة احتياطية مدمجة',
      en: 'All-in-one smart enclosures with integrated cooling, monitoring & UPS',
    },
    badge: 'Turnkey Cabinet',
  },
  {
    id: 'reel-6',
    image: asset('assets/from-company/project-16-tumuy.jpg'),
    title: {
      ar: 'المولدات الصناعية ولوحات ATS وأنظمة UPS',
      en: 'Industrial Diesel Generators, ATS Panels & Online UPS',
    },
    subtitle: {
      ar: 'مولدات Cummins و Perkins ولوحات توزيع رئيسية لاستمرارية بلا انقطاع',
      en: 'Cummins & Perkins backup power with zero-transfer Online UPS protection',
    },
    badge: 'Cummins • 0ms UPS',
  },
];

export const AMC_PACKAGES: AmcPackage[] = [
  {
    id: 'amc-business',
    name: { ar: 'باقة الأعمال الأساسية', en: 'Business Care' },
    audience: {
      ar: 'للشركات والمكاتب المتوسطة والعيادات والمعارض التجارية',
      en: 'For SMEs, corporate offices, clinics, and commercial branches',
    },
    slaResponse: { ar: 'استجابة في يوم العمل التالي (NBD)', en: 'Next Business Day (NBD) Response' },
    visitFrequency: { ar: '4 زيارات وقائية سنوياً (ربع سنوية)', en: 'Quarterly Preventive Visits (4/yr)' },
    servicesIncluded: ['networking', 'cctv'],
    features: [
      { ar: 'فحص دوري لخزائن الشبكة والسويتشات ونقاط Wi-Fi', en: 'Quarterly network cabinet, switch & Wi-Fi health audits' },
      { ar: 'فحص كاميرات المراقبة وأجهزة NVR وسلامة التخزين', en: 'CCTV camera alignment, NVR & storage retention checks' },
      { ar: 'تنظيف وتنظيم خزائن الاتصالات وتحديث توثيق المنافذ', en: 'Rack cleaning, dressing touch-ups & port map updates' },
      { ar: 'دعم فني عن بُعد وتقارير حالة فصلية للإدارة', en: 'Remote helpdesk support & quarterly health reports' },
    ],
  },
  {
    id: 'amc-enterprise',
    name: { ar: 'باقة المؤسسات المتكاملة', en: 'Enterprise Infrastructure' },
    badge: { ar: 'الأكثر طلباً للمؤسسات', en: 'Most Popular' },
    audience: {
      ar: 'للشركات الكبرى والجامعات والفنادق والمستشفيات والمباني الإدارية',
      en: 'For enterprises, universities, hospitals, and multi-floor headquarters',
    },
    slaResponse: { ar: 'استجابة ميدانية خلال 4 ساعات عمل', en: '4-Hour On-Site SLA Response' },
    visitFrequency: { ar: '12 زيارة وقائية سنوياً (شهرية)', en: 'Monthly Preventive Visits (12/yr)' },
    highlighted: true,
    servicesIncluded: ['networking', 'cctv', 'hvac', 'power'],
    features: [
      { ar: 'فحص وتشخيص دوري للشبكات بأجهزة Fluke DSX-8000', en: 'Periodic network diagnostics with Fluke DSX-8000' },
      { ar: 'صيانة وقائية لأنظمة CCTV والتحكم بالدخول والتيار الخفيف', en: 'Preventive servicing for CCTV, Access Control & low-current' },
      { ar: 'صيانة موسمية للمكيفات المركزية وتبريد غرف السيرفرات', en: 'Seasonal Central HVAC & server room cooling maintenance' },
      { ar: 'فحص بطاريات UPS واختبار جاهزية لوحات التحويل ATS', en: 'UPS battery health testing & ATS transfer readiness checks' },
      { ar: 'أولوية في توريد قطع الغيار والبدائل المؤقتة', en: 'Priority spare-parts sourcing & interim loaner units' },
    ],
  },
  {
    id: 'amc-mission-critical',
    name: { ar: 'باقة المهام الحرجة 24/7 SLA', en: 'Mission-Critical 24/7 SLA' },
    audience: {
      ar: 'لمراكز البيانات والمصانع والمؤسسات الحكومية والبنوك والمرافق الحيوية',
      en: 'For Data Centers, factories, government entities, and critical utilities',
    },
    slaResponse: { ar: 'طوارئ 24/7 واستجابة فورية خلال ساعتين', en: '24/7 Emergency Dispatch (< 2 Hours)' },
    visitFrequency: { ar: '24 زيارة وقائية سنوياً (نصف شهرية)', en: 'Bi-Weekly Audits & Monitoring (24/yr)' },
    servicesIncluded: ['networking', 'cctv', 'hvac', 'power'],
    features: [
      { ar: 'مهندس حساب مخصص ومراقبة استباقية لأنظمة الطاقة والتبريد', en: 'Dedicated account engineer & proactive power/thermal audits' },
      { ar: 'تنظيف متخصص لمراكز البيانات وفحص حراري للوحات MDB/ATS', en: 'Specialized Data Center cleaning & MDB/ATS thermal checks' },
      { ar: 'اختبارات تحميل المولدات (Load Testing) وصيانة وقائية شاملة', en: 'Diesel generator load testing & full mechanical/electrical service' },
      { ar: 'فحص شامل للألياف الضوئية ولحام طوارئ بأجهزة Fujikura/FITEL', en: 'Emergency fiber restoration with Fujikura/FITEL fusion splicers' },
      { ar: 'تقارير امتثال هندسية شهرية معتمدة للإدارة والتدقيق', en: 'Executive monthly SLA & compliance audit reporting' },
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-fluke',
    question: {
      ar: 'هل تشمل مشاريع الشبكات فحص وتقارير Fluke Networks المعتمدة (DSX-8000 / DSX-5000 / OTDR / OLTS)؟',
      en: 'Do your cabling & fiber projects include certified Fluke Networks (DSX-8000 / DSX-5000 / LinkIQ / OTDR / OLTS) reports?',
    },
    answer: {
      ar: 'نعم، نمتلك في السلك الذهبي منظومة فحص متكاملة من Fluke Networks تشمل DSX-8000 و DSX-5000 و LinkIQ™ (LiQ) إضافة إلى أجهزة فحص الألياف الضوئية OTDR Fiber و OLTS Fiber، ونسلّم تقارير قبول رسمية معتمدة لكل نقطة.',
      en: 'Yes. Golden Wire operates a full Fluke Networks certification suite including DSX-8000, DSX-5000, LinkIQ™ (LiQ), plus OTDR Fiber and OLTS Fiber testers, delivering official per-port pass reports at handover.',
    },
  },
  {
    id: 'faq-survey',
    question: {
      ar: 'هل المعاينة الميدانية وإعداد العرض الفني مجانية؟',
      en: 'Are on-site engineering surveys and technical proposals free of charge?',
    },
    answer: {
      ar: 'نعم، نقدم معاينة ميدانية مجانية بالكامل لموقع مشروعكم، متبوعة بعرض فني ومالي شفاف يشمل قائمة الكميات (BOQ) والمخططات الأولية وخيارات العلامات التجارية المعتمدة.',
      en: 'Yes, we provide complimentary on-site engineering surveys followed by a transparent technical and financial proposal, complete with BOQ, recommended equipment specs, and project timeline.',
    },
  },
  {
    id: 'faq-coverage',
    question: {
      ar: 'ما هي المناطق التي تغطيها خدماتكم في الأردن؟',
      en: 'Which regions across Jordan do you cover?',
    },
    answer: {
      ar: 'نعمل من خلال فرعينا في عمّان (الدوار السابع – مجمع طنوس التجاري 1 – الطابق الثاني – مكتب 205) ومادبا (شارع ماعين)، وتغطي فرقنا الهندسية الميدانية جميع محافظات المملكة الأردنية الهاشمية بما فيها الزرقاء، إربد، الكرك، السلط والعقبة.',
      en: 'We operate from two branches in Amman (7th Circle – Tannous Commercial Complex 1 – 2nd Floor – Office 205) and Madaba (Ma’in St.), with mobile engineering teams covering all governorates across Jordan including Zarqa, Irbid, Al-Karak, Al-Salt, and Aqaba.',
    },
  },
  {
    id: 'faq-power',
    question: {
      ar: 'كيف يتم تحديد قدرة المولد الكهربائي ونظام UPS المناسب لمنشأتنا؟',
      en: 'How do you size the right UPS and diesel generator for our facility?',
    },
    answer: {
      ar: 'يقوم مهندسونا بحساب الأحمال الفعلية والحرجة (خوادم، حواسيب، تكييف، إنارة، خطوط إنتاج) وإضافة هامش أمان هندسي 25% مع دراسة تيار الإقلاع (Inrush Current)، ثم تصميم لوحة ATS ونظام Online UPS لضمان تحويل صفري (0ms) للأجهزة الحساسة.',
      en: 'Our engineers calculate both critical IT and total facility loads, add a 25% engineering safety margin accounting for motor/HVAC inrush current, and specify matched ATS panels and 0ms Online Double-Conversion UPS systems.',
    },
  },
  {
    id: 'faq-hvac',
    question: {
      ar: 'هل توفرون حلول التكييف المركزي وتبريد غرف السيرفرات (Precision Cooling)؟',
      en: 'Do you handle both commercial Central HVAC and 24/7 Server Room cooling?',
    },
    answer: {
      ar: 'نعم، ننفذ أنظمة التكييف المركزي VRF/VRV الموفرة للطاقة وأعمال الدكت المعزول للمباني الإدارية والتجارية، إضافة إلى حلول التبريد الدقيق لغرف الخوادم ومراكز البيانات المصغرة للعمل المتواصل 24/7.',
      en: 'Yes. We engineer and install energy-efficient VRF/VRV central systems and insulated ductwork for commercial buildings, alongside 24/7 precision cooling tailored for server rooms and Micro Data Centers.',
    },
  },
  {
    id: 'faq-cctv',
    question: {
      ar: 'هل يمكن متابعة كاميرات المراقبة عن بُعد عبر الهاتف وكم مدة التسجيل؟',
      en: 'Can we monitor CCTV cameras remotely on mobile, and how long is footage retained?',
    },
    answer: {
      ar: 'بالتأكيد؛ نربط أنظمة المراقبة بشكل آمن ومشفّر على الهواتف الذكية وغرف التحكم مع تنبيهات فورية للحركة، ونصمم سعة التخزين (NVR / RAID) حسب حاجتكم لفترات حفظ تمتد من 15 إلى 90 يوماً أو أكثر.',
      en: 'Absolutely. We configure encrypted mobile and control-room viewing with smart motion alerts, and size NVR/RAID storage to meet your exact retention policy from 15 to 90+ days.',
    },
  },
  {
    id: 'faq-warranty',
    question: {
      ar: 'ما هي الضمانات وعقود الصيانة السنوية (AMC) التي تقدمونها بعد التسليم؟',
      en: 'What warranties and Annual Maintenance Contracts (AMC) are available post-handover?',
    },
    answer: {
      ar: 'تخضع جميع التوريدات والأعمال لكفالة مصنعية وتنفيذية معتمدة مع تسليم مخططات As-Built، كما نوفر 3 مستويات من عقود الصيانة السنوية (AMC) بزمن استجابة محدد يبدأ من ساعتين للطوارئ 24/7.',
      en: 'All equipment and workmanship carry certified warranties with full As-Built documentation. We also offer 3 Annual Maintenance Contract (AMC) SLA tiers with guaranteed response times down to 2-hour 24/7 emergency dispatch.',
    },
  },
];

export const CERTIFIED_EQUIPMENT: EquipmentItem[] = [
  {
    id: 'fluke-dsx8000',
    name: 'Fluke Networks DSX-8000',
    role: {
      ar: 'جهاز الفحص والمعايرة المعتمد',
      en: 'Certified CableAnalyzer™',
    },
    description: {
      ar: 'نمتلك أحدث إصدار معاير لفحص واعتماد كابلات UTP و FTP والألياف الضوئية حتى Cat8 وإصدار تقارير قبول رسمية لكل نقطة.',
      en: 'Latest calibrated unit for certifying UTP, FTP, and Fiber links up to Cat8 with official per-port compliance reports.',
    },
    image: asset('assets/from-company/equipment-fluke-dsx8000.jpg'),
  },
  {
    id: 'fujikura-fsm70r',
    name: 'Fujikura FSM-70R+',
    role: {
      ar: 'جهاز لحام الألياف الضوئية',
      en: 'Precision Fiber Fusion Splicer',
    },
    description: {
      ar: 'جهاز لحام ألياف ضوئية صناعي عالي الدقة لضمان أقل فقد إشارة (Ultra-low Splice Loss) في شبكات الـ Backbone ومراكز البيانات.',
      en: 'Industrial-grade fusion splicer delivering ultra-low splice loss across enterprise fiber backbones and data centers.',
    },
    image: asset('assets/from-company/equipment-fujikura-fsm70r.jpg'),
  },
  {
    id: 'fitel-s178',
    name: 'FITEL S178',
    role: {
      ar: 'جهاز لحام ألياف ضوئية ميداني',
      en: 'High-Speed Core Alignment Splicer',
    },
    description: {
      ar: 'أداء ميداني سريع وموثوق في لحام الألياف الضوئية للربط بين المباني والجامعات والمشاريع الكبرى.',
      en: 'Fast, field-proven core-alignment fusion splicer for multi-building campus and enterprise fiber deployments.',
    },
    image: asset('assets/from-company/equipment-fitel-s178.jpg'),
  },
];

export const REAL_CLIENTS: ClientItem[] = [
  {
    id: 'client-jepco',
    name: { ar: 'شركة الكهرباء الأردنية', en: 'Jordanian Electric Power Co. (JEPCO)' },
    sector: { ar: 'الطاقة والمرافق', en: 'Energy & Utility' },
    logo: asset('assets/from-company/clients/client-6.jpg'),
  },
  {
    id: 'client-miyahuna',
    name: { ar: 'شركة مياهنا', en: 'Miyahuna (Jordan Water Co.)' },
    sector: { ar: 'المياه والمرافق', en: 'Water Utility' },
    logo: asset('assets/from-company/clients/client-9.jpg'),
  },
  {
    id: 'client-hakeem',
    name: { ar: 'حكيم — البرنامج الوطني لحوسبة القطاع الصحي', en: 'Hakeem — National E-Health Program' },
    sector: { ar: 'الصحة والتكنولوجيا الوطنية', en: 'National Healthcare IT' },
    logo: asset('assets/from-company/clients/client-8.png'),
  },
  {
    id: 'client-court',
    name: { ar: 'المحكمة الدستورية', en: 'Constitutional Court of Jordan' },
    sector: { ar: 'القطاع القضائي والحكومي', en: 'Judiciary / Government' },
    logo: asset('assets/from-company/clients/client-7.jpg'),
  },
  {
    id: 'client-jiacc',
    name: { ar: 'هيئة النزاهة ومكافحة الفساد', en: 'Integrity & Anti-Corruption Commission' },
    sector: { ar: 'مؤسسة حكومية', en: 'Government' },
    logo: asset('assets/from-company/clients/client-3.jpg'),
  },
  {
    id: 'client-jcc',
    name: { ar: 'المؤسسة التعاونية الأردنية', en: 'Jordan Co-operative Corporation (JCC)' },
    sector: { ar: 'القطاع العام', en: 'Public Sector' },
    logo: asset('assets/from-company/clients/client-5.png'),
  },
  {
    id: 'client-mutah',
    name: { ar: 'جامعة مؤتة', en: 'Mutah University' },
    sector: { ar: 'التعليم العالي', en: 'Higher Education' },
    logo: asset('assets/from-company/clients/client-4.png'),
  },
  {
    id: 'client-zarqa',
    name: { ar: 'جامعة الزرقاء', en: 'Zarqa University' },
    sector: { ar: 'التعليم العالي', en: 'Higher Education' },
    logo: asset('assets/from-company/clients/client-1.jpg'),
  },
  {
    id: 'client-adtech',
    name: { ar: 'أدتك (adtech)', en: 'adtech' },
    sector: { ar: 'التكنولوجيا والأعمال', en: 'Technology / Enterprise' },
    logo: asset('assets/from-company/clients/client-2.jpg'),
  },
];

export const PROCESS_STEPS: {
  step: string;
  title: LocalizedText;
  description: LocalizedText;
}[] = [
  {
    step: '01',
    title: { ar: 'معاينة ميدانية مجانية ودراسة هندسية', en: 'Free Site Survey & Engineering Audit' },
    description: {
      ar: 'زيارة ميدانية مجانية للموقع لتقييم مسارات الشبكات، نقاط المراقبة، الأحمال الحرارية والقدرة الكهربائية بدقة.',
      en: 'Complimentary on-site engineering assessment of cabling routes, security zones, thermal loads, and power sizing.',
    },
  },
  {
    step: '02',
    title: { ar: 'تصميم ومخططات تنفيذية وعرض شفاف', en: 'Technical Proposal & Shop Drawings' },
    description: {
      ar: 'تقديم عرض فني ومالي مفصل يشمل خطط التركيب (Method Statements)، المخططات التنفيذية، وخطة الترقيم.',
      en: 'Detailed technical proposal, shop drawings, installation method statements, and transparent BOQ pricing.',
    },
  },
  {
    step: '03',
    title: { ar: 'تنفيذ معتمد واختبار Fluke DSX-8000', en: 'Turnkey Execution & Certified Testing' },
    description: {
      ar: 'تنفيذ احترافي بفريق معتمد مع لحام الألياف الضوئية واختبار كل نقطة بجهاز Fluke DSX-8000 واختبارات التحميل.',
      en: 'Clean installation by certified engineers, precision fiber splicing, Fluke DSX-8000 certification, and load testing.',
    },
  },
  {
    step: '04',
    title: { ar: 'تسليم As-Built وضمان وصيانة وقائية', en: 'As-Built Handover & Preventive SLA' },
    description: {
      ar: 'تسليم مخططات المشروع النهائية (As-Built) وتقارير الفحص وتدريب فريقكم مع ضمان وصيانة وقائية مستمرة.',
      en: 'Complete as-built documentation, test certificates, operator handover, and ongoing preventive maintenance.',
    },
  },
];

export const FACILITY_TYPES: { id: string; label: LocalizedText }[] = [
  { id: 'office', label: { ar: 'شركة / مبنى إداري', en: 'Corporate Office' } },
  { id: 'government', label: { ar: 'مؤسسة حكومية / جامعة', en: 'Government / University' } },
  { id: 'datacenter', label: { ar: 'مركز بيانات / غرفة خوادم', en: 'Data Center / Server Room' } },
  { id: 'industrial', label: { ar: 'مصنع / مستودع', en: 'Factory / Warehouse' } },
  { id: 'healthcare', label: { ar: 'مستشفى / مركز طبي / فندق', en: 'Hospital / Clinic / Hotel' } },
  { id: 'commercial', label: { ar: 'مجمع تجاري / مشروع سكني', en: 'Commercial / Residential Project' } },
];

export const JORDAN_CITIES: { id: string; label: LocalizedText }[] = [
  { id: 'amman', label: { ar: 'عمّان', en: 'Amman' } },
  { id: 'madaba', label: { ar: 'مادبا', en: 'Madaba' } },
  { id: 'zarqa', label: { ar: 'الزرقاء', en: 'Zarqa' } },
  { id: 'irbid', label: { ar: 'إربد', en: 'Irbid' } },
  { id: 'aqaba', label: { ar: 'العقبة', en: 'Aqaba' } },
  { id: 'karak', label: { ar: 'الكرك', en: 'Al-Karak' } },
  { id: 'salt', label: { ar: 'السلط', en: 'Al-Salt' } },
  { id: 'other', label: { ar: 'محافظة أخرى في الأردن', en: 'Other City in Jordan' } },
];
