import type {
  AmcPackage,
  ClientItem,
  CompanyInfo,
  EquipmentItem,
  FaqItem,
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
  leadership: [
    {
      id: 'mohamad-jaara',
      name: { ar: 'محمد جعارة', en: 'Mohamad Jaara' },
      role: { ar: 'المدير العام', en: 'General Manager' },
      email: 'moh.jaraa@goldenwire.net',
    },
    {
      id: 'odai-al-shouani',
      name: { ar: 'عدي الشوعاني', en: 'Odai Al-Shouani' },
      role: { ar: 'الإدارة التنفيذية', en: 'Co-Owner & Management' },
    },
  ],
  phoneDisplay: '+962 79 698 6219',
  phoneHref: '+962796986219',
  landlineDisplay: '06 582 0367',
  landlineHref: '+96265820367',
  whatsappNumber: '962796986219',
  email: 'moh.jaraa@goldenwire.net',
  profilePdfUrl: asset('assets/Golden_Wire_Company_Profile_AR.pdf'),
  profilePdfArUrl: asset('assets/Golden_Wire_Company_Profile_AR.pdf'),
  profilePdfEnUrl: asset('assets/Golden_Wire_Company_Profile_EN.pdf'),
  branches: [
    {
      label: { ar: 'الفرع الرئيسي — عمّان', en: 'Main Branch — Amman' },
      address: {
        ar: 'عمّان – الدوار السابع – مجمع طنوس التجاري 1 – الطابق الثاني – مكتب 205',
        en: 'Amman – 7th Circle – Tannous Commercial Complex 1 – 2nd Floor – Office 205',
      },
      mapUrl:
        'https://www.google.com/maps/search/?api=1&query=Tannous+Commercial+Complex+1+7th+Circle+Amman+Jordan',
    },
    {
      label: { ar: 'فرع مادبا', en: 'Madaba Branch' },
      address: {
        ar: 'مادبا – شارع ماعين، الأردن',
        en: "Madaba – Ma'in Street, Jordan",
      },
      mapUrl:
        'https://www.google.com/maps/search/?api=1&query=Main+Street+Madaba+Jordan',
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

export const TRUST_METRICS: {
  value: string;
  numericTarget?: number;
  suffix?: string;
  label: LocalizedText;
}[] = [
  {
    value: '11+',
    numericTarget: 11,
    suffix: '+',
    label: {
      ar: 'مؤسسات حكومية وبنوك وجامعات ومرافق وطنية تثق بنا',
      en: 'Major Jordanian Institutions, Banks & Utilities Served',
    },
  },
  {
    value: '7',
    numericTarget: 7,
    suffix: '',
    label: {
      ar: 'أجهزة فحص ولحام ألياف ضوئية معتمدة ميدانياً',
      en: 'Certified Diagnostic & Fiber Splicing Instruments',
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
      ar: 'تمديدات Cat6–Cat8 وألياف ضوئية وفحص واعتماد متكامل بأحدث الأجهزة الهندسية',
      en: 'Cat6–Cat8 cabling, fiber splicing & turnkey data centers with certified testing',
    },
    description: {
      ar: 'تصميم وتنفيذ شبكات الحاسوب والكابلات المهيكلة (Cat6 / Cat6A / Cat7 / Cat7A / Cat8 والألياف الضوئية) وتجهيز غرف الخوادم ومراكز البيانات ومراكز البيانات المصغرة (Micro Data Centers) بفريق لحام ألياف ضوئية متخصص واختبارات اعتماد شاملة للنحاس والألياف الضوئية.',
      en: 'Turnkey design, supply, and implementation of Cat6 through Cat8 copper and fiber-optic structured cabling, Micro Data Centers, full server room engineering, precision fusion splicing, and comprehensive copper & fiber certification testing.',
    },
    image: asset('assets/from-company/pdf-extracted/pdf-cabling-orange-harness-wide.jpg'),
    imageAlt: {
      ar: 'تنفيذ فعلي لتمديدات وتنظيم كابلات الشبكة المهيكلة من مشاريع السلك الذهبي',
      en: 'Authentic Golden Wire high-density structured cabling installation',
    },
    specs: [
      {
        ar: 'تمديد وتنسيق كابلات Cat8 / Cat7 / Cat6A / Cat6 والألياف الضوئية',
        en: 'Cat8 / Cat7 / Cat6A / Cat6 structured cabling and fiber optic installation & dressing',
      },
      {
        ar: 'تجهيز خزائن مراكز البيانات (Data Center & Micro Data Center)',
        en: 'Data Center & Micro Data Center cabinet and rack integration',
      },
      {
        ar: 'فريق متخصص في لحام الألياف الضوئية واختبار الفقد الضوئي وتتبع الأعطال بدقة عالية',
        en: 'Specialized team for fiber optic splicing, optical loss testing (OLTS), and precision fault tracing (OTDR)',
      },
      {
        ar: 'اختبارات اعتماد متكاملة للشبكات والألياف الضوئية مع إصدار تقارير قبول رسمية لكل منفذ',
        en: 'Comprehensive network & fiber certification testing with official per-port acceptance reports',
      },
    ],
    standards: ['ANSI/TIA-568', 'ANSI/TIA-942', 'Fluke Networks Suite', 'Fiber Splicing'],
    deliverables: [
      { ar: 'معاينة ميدانية مجانية ومخططات تنفيذية (Shop & As-Built)', en: 'Free Site Survey, Shop & As-Built Drawings' },
      { ar: 'تقارير فحص واعتماد رسمية لكل منفذ نحاسي وضوئي', en: 'Official Certification Reports for Every Copper & Fiber Link' },
      { ar: 'نظام ترقيم احترافي وصيانة وتنظيف مراكز البيانات', en: 'Labeling Scheme & Data Center Maintenance' },
    ],
    metricLabel: { ar: 'معيار الأداء', en: 'Performance Tier' },
    metricValue: 'Cat6A – Cat8 / Fiber',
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
      ar: 'أنظمة مراقبة IP و Analog للمنشآت الحيوية والحدودية مع تغطية 24/7',
      en: 'Enterprise & perimeter IP/Analog CCTV, access control & low-current integration',
    },
    description: {
      ar: 'توريد وتركيب وبرمجة أنظمة كاميرات المراقبة الشبكية (IP CCTV) والتناظرية للمباني والمنشآت الحيوية والأعمدة الخارجية بمواسير EMT محمية، مع رؤية ليلية وتنبيهات ذكية وأنظمة التحكم بالدخول والتيار الخفيف المتكاملة.',
      en: 'Supply, installation, and programming of IP and Analog CCTV systems for institutional buildings and high-security perimeters with protected EMT conduits, night vision, access control, and 24/7 remote monitoring.',
    },
    image: asset('assets/from-company/pdf-extracted/pdf-cctv-border-security-site.jpg'),
    imageAlt: {
      ar: 'مشروع فعلي لأنظمة كاميرات المراقبة الخارجية في منشأة حدودية بالأردن',
      en: 'Authentic Golden Wire outdoor perimeter CCTV installation at a Jordanian border facility',
    },
    specs: [
      {
        ar: 'توريد وتركيب وبرمجة كاميرات IP و Analog بدقة 4K ورؤية ليلية وتغطية 360°',
        en: '4K IP & Analog cameras with night vision, 360° panoramic views & motion detection',
      },
      {
        ar: 'تمديدات خارجية محمية بمواسير EMT وعلب توصيل مقاومة للعوامل الجوية وأعمدة مراقبة',
        en: 'Weatherproof outdoor EMT conduit pathways, junction boxes & pole-mounted cameras',
      },
      {
        ar: 'ربط مباشر على الهواتف والأجهزة اللوحية وغرف المراقبة مع تخزين NVR آمن',
        en: '24/7 remote mobile/tablet viewing, instant alerts, and redundant NVR storage',
      },
      {
        ar: 'أنظمة التحكم بالأبواب (Access Control)، الحضور والانصراف، والبدالات الشبكية',
        en: 'Biometric & RFID access control, time attendance, and IP telephony systems',
      },
    ],
    standards: ['IP & Analog CCTV', 'ONVIF / PoE+', 'Weatherproof EMT', '24/7 Mobile View'],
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
      ar: 'دراسة الأحمال الحرارية وتوريد وتركيب أنظمة التكييف المركزي (VRF / VRV، التشيلرات، الباكج، التكييف المخفي) وحلول التبريد الدقيق لمراكز البيانات بنظامي In-Room Cooling (وحدات CRAC المحيطية) و In-Row Cooling (التبريد بين الصفوف للأحمال عالية الكثافة).',
      en: 'Thermal load engineering, supply, and installation of VRF/VRV central air conditioning, chillers, rooftop condensers, and 24/7 Data Center precision cooling covering both In-Room Cooling (perimeter CRAC) and In-Row Cooling (close-coupled high-density thermal control).',
    },
    image: asset('assets/from-company/pdf-extracted/pdf-hvac-inroom-cooling-team.jpg'),
    imageAlt: {
      ar: 'فريق السلك الذهبي أثناء تركيب وحدة التبريد الدقيق In-Room Cooling لمركز بيانات',
      en: 'Golden Wire uniformed engineers installing an In-Room precision cooling unit',
    },
    specs: [
      {
        ar: 'أنظمة التكييف المركزي المتغير (VRF / VRV) والتشيلرات ووحدات الأسطح التجارية',
        en: 'Energy-saving Inverter VRF/VRV, chillers, and commercial rooftop condenser systems',
      },
      {
        ar: 'أنظمة التبريد الدقيق لمراكز البيانات بنظامي In-Room Cooling (CRAC) و In-Row Cooling للعمل 24/7',
        en: '24/7 Data Center precision thermal control: In-Room Cooling (CRAC) & In-Row Cooling',
      },
      {
        ar: 'أعمال مجاري الهواء (Ductwork) وتمديدات النحاس المعزولة وموازنة تدفق الهواء',
        en: 'Insulated ductwork, precision copper piping, grilles, and air balancing',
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
    image: asset('assets/from-company/pdf-extracted/pdf-generators-dual-cummins.jpg'),
    imageAlt: {
      ar: 'مشروع فعلي لتوريد وتركيب مولدين كهربائيين صناعيين Cummins من تنفيذ السلك الذهبي',
      en: 'Authentic Golden Wire dual industrial Cummins diesel generators installation',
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
  { id: 'cabling', label: { ar: 'الشبكات والكابلات', en: 'Structured Cabling' } },
  { id: 'cctv', label: { ar: 'كاميرات المراقبة', en: 'CCTV & Security' } },
  { id: 'hvac', label: { ar: 'التكييف والتبريد الدقيق', en: 'Central & Precision HVAC' } },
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
    id: 'pdf-dc-cold-aisle',
    category: 'datacenter',
    title: {
      ar: 'ممر احتواء بارد (Cold-Aisle Containment) لمركز بيانات مؤسسي',
      en: 'Enterprise Data Center Cold-Aisle Containment Corridor',
    },
    summary: {
      ar: 'تجهيز ممر خوادم مؤسسي متكامل بأرضية مرتفعة، احتواء للممر البارد، ومسارات طاقة وبيانات معزولة.',
      en: 'Full institutional server corridor engineered with raised flooring, cold-aisle containment, and segregated overhead pathways.',
    },
    challenge: {
      ar: 'تحقيق أعلى كفاءة تبريد لصفوف خوادم مزدوجة مع منع اختلاط الهواء الساخن والبارد.',
      en: 'Maximizing cooling efficiency across dual server rows while eliminating hot/cold air recirculation.',
    },
    solution: {
      ar: 'تركيب صفوف خزائن متقابلة مع أبواب احتواء للممر البارد وتوزيع هواء مضغوط أسفل الأرضية المرتفعة.',
      en: 'Installed opposing server rack rows sealed with cold-aisle containment and pressurized under-floor airflow.',
    },
    standardsUsed: ['ANSI/TIA-942', 'Cold-Aisle Containment', 'Raised Floor'],
    date: { ar: 'مشاريع مراكز البيانات', en: 'Data Center Projects' },
    location: { ar: 'الأردن', en: 'Jordan' },
    image: asset('assets/from-company/pdf-extracted/pdf-dc-cold-aisle-corridor.jpg'),
    imageAlt: {
      ar: 'ممر احتواء بارد لمركز بيانات مؤسسي من مشاريع السلك الذهبي',
      en: 'Golden Wire enterprise Data Center cold-aisle containment corridor',
    },
    tags: [
      { ar: 'مركز بيانات', en: 'Data Center' },
      { ar: 'احتواء بارد', en: 'Cold Aisle' },
    ],
  },
  {
    id: 'pdf-hvac-inroom',
    category: 'hvac',
    title: {
      ar: 'تركيب وحدات التبريد الدقيق (In-Room & In-Row Cooling) بفريقنا الهندسي',
      en: 'In-Room & In-Row Precision Cooling Installation by Golden Wire Team',
    },
    summary: {
      ar: 'فريق السلك الذهبي بالزي الرسمي أثناء تركيب وتشغيل وحدات التبريد الدقيق لغرفة خوادم مؤسسية.',
      en: 'Uniformed Golden Wire engineers installing and commissioning precision thermal control units for an enterprise server room.',
    },
    challenge: {
      ar: 'تأمين تبريد مستمر 24/7 بدقة حرارة ورطوبة عالية لحماية الخوادم الحساسة من الإجهاد الحراري.',
      en: 'Guaranteeing 24/7 temperature and humidity stability for mission-critical server infrastructure.',
    },
    solution: {
      ar: 'توريد وتركيب وحدات التبريد الدقيق مع تمديدات النحاس المعزولة واختبارات التشغيل والموازنة.',
      en: 'Supplied and commissioned precision cooling units with insulated copper piping and airflow balancing.',
    },
    standardsUsed: ['In-Room Cooling', 'In-Row Cooling', 'ASHRAE TC 9.9'],
    date: { ar: 'فريق التكييف الدقيق', en: 'Precision HVAC Team' },
    location: { ar: 'عمّان، الأردن', en: 'Amman, Jordan' },
    image: asset('assets/from-company/pdf-extracted/pdf-hvac-inroom-cooling-team.jpg'),
    imageAlt: {
      ar: 'فريق السلك الذهبي أثناء تركيب وحدة التبريد الدقيق In-Room Cooling',
      en: 'Golden Wire uniformed engineering team installing In-Room Cooling unit',
    },
    tags: [
      { ar: 'In-Room / In-Row', en: 'In-Room / In-Row' },
      { ar: 'تكييف دقيق', en: 'Precision HVAC' },
    ],
  },
  {
    id: 'pdf-generators-dual',
    category: 'power',
    title: {
      ar: 'توريد وتركيب مولدات Cummins الصناعية المزدوجة (N+1)',
      en: 'Dual Industrial Cummins Diesel Generators (N+1 Redundancy)',
    },
    summary: {
      ar: 'توريد وتركيب مولدين صناعيين Cummins بكاتم صوت لتأمين طاقة احتياطية مزدوجة ومستمرة للمنشآت الحيوية.',
      en: 'Turnkey deployment of dual acoustic-canopy Cummins industrial diesel generators for N+1 backup power continuity.',
    },
    challenge: {
      ar: 'ضمان استمرارية التشغيل الكامل للمنشأة حتى أثناء انقطاع الشبكة العامة أو صيانة أحد المولدات.',
      en: 'Ensuring zero operational interruption during extended utility outages or scheduled single-unit servicing.',
    },
    solution: {
      ar: 'تركيب مولدين Cummins صناعيين مربوطين بلوحات تحويل أوتوماتيكي ATS مع اختبارات التحميل الكاملة.',
      en: 'Commissioned dual Cummins generators integrated with automated ATS transfer switchboards and load testing.',
    },
    standardsUsed: ['Cummins Industrial', 'N+1 Redundancy', 'ISO 8528', 'ATS Panels'],
    date: { ar: 'مشاريع الطاقة الاحتياطية', en: 'Backup Power Projects' },
    location: { ar: 'الأردن', en: 'Jordan' },
    image: asset('assets/from-company/pdf-extracted/pdf-generators-dual-cummins.jpg'),
    imageAlt: {
      ar: 'مولدان كهربائيان صناعيان Cummins من تنفيذ السلك الذهبي',
      en: 'Dual industrial Cummins backup generators installed by Golden Wire',
    },
    tags: [
      { ar: 'مولدات Cummins', en: 'Cummins N+1' },
      { ar: 'طاقة احتياطية', en: 'Backup Power' },
    ],
  },
  {
    id: 'pdf-cctv-border',
    category: 'cctv',
    title: {
      ar: 'أنظمة كاميرات المراقبة الخارجية لمنشأة حدودية وأمنية في الأردن',
      en: 'Outdoor Perimeter IP CCTV at a Jordanian Security & Border Site',
    },
    summary: {
      ar: 'تنفيذ شبكة كاميرات مراقبة خارجية عالية الدقة على أعمدة ومسارات محمية لتأمين المداخل والساحات الحيوية.',
      en: 'Deployment of weatherproof high-definition outdoor IP surveillance cameras on poles and protected pathways.',
    },
    challenge: {
      ar: 'تأمين مساحات خارجية واسعة في ظروف مناخية قاسية مع رؤية ليلية واضحة وموثوقية عالية.',
      en: 'Covering wide outdoor security perimeters under harsh weather with reliable night vision and zero blind spots.',
    },
    solution: {
      ar: 'تركيب كاميرات IP مقاومة للعوامل الجوية مع تمديدات EMT محمية وربط مباشر بغرفة المراقبة المركزية.',
      en: 'Installed IP67 weatherproof cameras with protected EMT conduits linked directly to central NVR monitoring.',
    },
    standardsUsed: ['IP67 Outdoor CCTV', 'EMT Conduit', '24/7 NVR'],
    date: { ar: 'مشاريع الحماية والمراقبة', en: 'Security & CCTV' },
    location: { ar: 'الأردن', en: 'Jordan' },
    image: asset('assets/from-company/pdf-extracted/pdf-cctv-border-security-site.jpg'),
    imageAlt: {
      ar: 'أنظمة كاميرات المراقبة الخارجية في منشأة حدودية بالأردن',
      en: 'Outdoor IP CCTV security installation at a Jordanian border facility',
    },
    tags: [
      { ar: 'كاميرات مراقبة', en: 'Perimeter CCTV' },
      { ar: 'أمن المنشآت', en: 'Facility Security' },
    ],
  },
  {
    id: 'pdf-cabling-underfloor',
    category: 'cabling',
    title: {
      ar: 'مسارات كابلات مهيكلة أسفل الأرضية المرتفعة (Underfloor Pathways)',
      en: 'Structured Cabling Trays & Underfloor Pathways',
    },
    summary: {
      ar: 'تنفيذ مسارات كابلات شبكية وطاقة مفصولة ومنظمة بدقة هندسية أسفل الأرضية المرتفعة لغرف الخوادم.',
      en: 'Cleanly segregated data and power cable trays routed beneath raised flooring inside an enterprise server room.',
    },
    challenge: {
      ar: 'فصل كابلات البيانات عن كابلات الطاقة أسفل الأرضية المرتفعة لتفادي التداخل وضمان تدفق هواء التبريد.',
      en: 'Separating data and power trays under raised flooring to prevent EMI and maintain unobstructed cooling airflow.',
    },
    solution: {
      ar: 'تركيب صواني كابلات معدنية مخصصة ومسارات مرمّزة بالألوان مع فحص واعتماد كامل لجميع الخطوط.',
      en: 'Engineered dedicated metallic trays with color-coded bundles and 100% link certification.',
    },
    standardsUsed: ['ANSI/TIA-568', 'EMI Separation', 'Raised Floor Trays'],
    date: { ar: 'الشبكات المهيكلة', en: 'Structured Cabling' },
    location: { ar: 'عمّان، الأردن', en: 'Amman, Jordan' },
    image: asset('assets/from-company/pdf-extracted/pdf-cabling-underfloor-pathways.jpg'),
    imageAlt: {
      ar: 'مسارات كابلات الشبكة والطاقة أسفل الأرضية المرتفعة',
      en: 'Segregated structured cabling trays beneath raised server room flooring',
    },
    tags: [
      { ar: 'مسارات كابلات', en: 'Cable Pathways' },
      { ar: 'تنظيم قياسي', en: 'TIA Standard' },
    ],
  },
  {
    id: 'pdf-hvac-chillers',
    category: 'hvac',
    title: {
      ar: 'وحدات التكييف المركزي والتشيلرات للأسطح التجارية والمؤسسية',
      en: 'Commercial Rooftop Condensers & Chiller HVAC Row',
    },
    summary: {
      ar: 'توريد وتركيب صف وحدات تكييف مركزي وتشيلرات مع شبكات الأنابيب والعزل الحراري للمباني الكبرى.',
      en: 'Supply and installation of multi-unit rooftop HVAC condensers and chillers with insulated piping for commercial buildings.',
    },
    challenge: {
      ar: 'تغطية الأحمال الحرارية العالية لمبنى متعدد الطوابق بكفاءة طاقة وموثوقية تشغيلية في الصيف.',
      en: 'Meeting peak summer cooling loads across a multi-story facility with high energy efficiency.',
    },
    solution: {
      ar: 'تركيب صف وحدات تكييف مركزي متوازنة مع قواعد امتصاص اهتزازات وتمديدات معزولة ومفحوصة الضغط.',
      en: 'Installed balanced multi-unit condenser arrays on vibration isolators with pressure-tested insulated lines.',
    },
    standardsUsed: ['Central HVAC', 'Chillers / VRF', 'Thermal Insulation'],
    date: { ar: 'التكييف المركزي', en: 'Central HVAC' },
    location: { ar: 'الأردن', en: 'Jordan' },
    image: asset('assets/from-company/pdf-extracted/pdf-hvac-chiller-units-row.jpg'),
    imageAlt: {
      ar: 'صف وحدات التكييف المركزي والتشيلرات على سطح مبنى تجاري',
      en: 'Row of commercial central HVAC chiller units installed on rooftop',
    },
    tags: [
      { ar: 'تكييف مركزي', en: 'Central HVAC' },
      { ar: 'تشيلرات', en: 'Chiller Units' },
    ],
  },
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
    standardsUsed: ['Vertiv Liebert CW', 'In-Room Cooling', 'ASHRAE TC 9.9'],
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
    standardsUsed: ['Schneider Electric', 'Raised Floor', 'TIA-942'],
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
    standardsUsed: ['Micro Data Center', 'UPS/PDU Redundancy', 'Smart Monitoring'],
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
    standardsUsed: ['Cat6A / Cat7', 'TIA/EIA-568', 'ISO/IEC 11801'],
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
  },
  {
    id: 'pdf-cctv-outdoor',
    category: 'cctv',
    title: {
      ar: 'تركيب كاميرات مراقبة IP خارجية بمسارات EMT محمية',
      en: 'Outdoor IP Surveillance & Protected EMT Conduit Installation',
    },
    summary: {
      ar: 'توريد وتركيب كاميرات مراقبة خارجية مقاومة للعوامل الجوية مع تمديدات EMT محكمة الإغلاق لحماية الكابلات.',
      en: 'Weatherproof exterior IP camera installation with sealed metallic EMT conduits protecting all cabling.',
    },
    challenge: {
      ar: 'حماية تمديدات الكاميرات الخارجية من أشعة الشمس والأمطار والعبث الميداني.',
      en: 'Protecting exterior camera cabling against UV exposure, rain, and physical tampering.',
    },
    solution: {
      ar: 'استخدام مواسير EMT مجلفنة وعلب توصيل مقاومة للماء IP67 مع معايرة زوايا التصوير والربط الشبكي.',
      en: 'Routed galvanized EMT conduits with IP67 weatherproof junction boxes and calibrated camera angles.',
    },
    standardsUsed: ['IP67 Rated', 'Galvanized EMT', 'PoE+ Surveillance'],
    date: { ar: 'كاميرات المراقبة', en: 'CCTV Installations' },
    location: { ar: 'الأردن', en: 'Jordan' },
    image: asset('assets/from-company/pdf-extracted/pdf-cctv-outdoor-ip-camera.jpg'),
    imageAlt: {
      ar: 'كاميرا مراقبة خارجية مثبتة بمسارات EMT محمية',
      en: 'Outdoor IP surveillance camera with protected EMT conduit box',
    },
    tags: [
      { ar: 'كاميرات IP', en: 'Outdoor IP CCTV' },
      { ar: 'تمديدات EMT', en: 'EMT Protected' },
    ],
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
    standardsUsed: ['IEC 61439', 'ATS / MDB', 'Insulation Tested'],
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
  },
];

export const SHOWREEL_SLIDES = [
  {
    id: 'reel-1',
    image: asset('assets/from-company/pdf-extracted/pdf-dc-cold-aisle-corridor.jpg'),
    title: {
      ar: 'تجهيز مراكز البيانات واحتواء الممر البارد',
      en: 'Enterprise Data Centers & Cold-Aisle Containment',
    },
    subtitle: {
      ar: 'غرف خوادم مؤسسية متكاملة بأرضيات مرتفعة وتبريد دقيق للعمل 24/7',
      en: 'Turnkey server rooms with raised floors and 24/7 thermal engineering',
    },
    badge: 'ANSI/TIA-942',
  },
  {
    id: 'reel-2',
    image: asset('assets/from-company/pdf-extracted/pdf-cabling-orange-harness-wide.jpg'),
    title: {
      ar: 'الشبكات والكابلات المهيكلة عالية الكثافة',
      en: 'High-Density Structured Cabling & Fiber Backbones',
    },
    subtitle: {
      ar: 'تنفيذ Cat6A–Cat8 وفحص واعتماد متكامل بأحدث الأجهزة الهندسية',
      en: 'Cat6A–Cat8 installations validated with comprehensive diagnostic testing',
    },
    badge: 'Cat6A – Cat8 / Fiber',
  },
  {
    id: 'reel-3',
    image: asset('assets/from-company/pdf-extracted/pdf-hvac-inroom-cooling-team.jpg'),
    title: {
      ar: 'التكييف المركزي والتبريد الدقيق (In-Room & In-Row Cooling)',
      en: 'Central HVAC, In-Room Cooling & In-Row Cooling',
    },
    subtitle: {
      ar: 'فريقنا الهندسي أثناء تركيب وتشغيل وحدات التبريد الدقيق لمراكز البيانات',
      en: 'Our certified engineers commissioning precision cooling for critical IT rooms',
    },
    badge: 'In-Room & In-Row',
  },
  {
    id: 'reel-4',
    image: asset('assets/from-company/pdf-extracted/pdf-generators-dual-cummins.jpg'),
    title: {
      ar: 'المولدات الصناعية ولوحات ATS وأنظمة UPS',
      en: 'Industrial Cummins Generators, ATS Panels & Online UPS',
    },
    subtitle: {
      ar: 'طاقة احتياطية مزدوجة (N+1) لضمان استمرارية أعمالك بلا انقطاع',
      en: 'N+1 redundant backup power engineered for uninterrupted operations',
    },
    badge: 'Cummins • 0ms UPS',
  },
  {
    id: 'reel-5',
    image: asset('assets/from-company/pdf-extracted/pdf-cctv-border-security-site.jpg'),
    title: {
      ar: 'أنظمة كاميرات المراقبة الخارجية والتيار الخفيف',
      en: 'Perimeter IP CCTV & Low-Current Security Systems',
    },
    subtitle: {
      ar: 'حماية شاملة للمنشآت الحيوية والحدودية بمسارات EMT ومراقبة 24/7',
      en: 'Weatherproof surveillance and access control for critical Jordanian sites',
    },
    badge: '4K • IP67 • 24/7',
  },
  {
    id: 'reel-6',
    image: asset('assets/from-company/project-07-hhh.jpg'),
    title: {
      ar: 'تكامل البنية التحتية الكاملة تحت سقف واحد',
      en: 'Full Turnkey Infrastructure Under One Roof',
    },
    subtitle: {
      ar: 'من المعاينة المجانية وحتى التسليم الموثّق وعقود الصيانة السنوية',
      en: 'From complimentary site surveys to As-Built handover and preventive SLAs',
    },
    badge: 'Turnkey Engineering',
  },
];

export const CERTIFIED_EQUIPMENT: EquipmentItem[] = [
  {
    id: 'fluke-dsx8000',
    name: 'Fluke Networks DSX-8000',
    role: {
      ar: 'فحص واعتماد النحاس حتى Cat8',
      en: 'Cat6A / Cat8 CableAnalyzer™',
    },
    description: {
      ar: 'أحدث إصدار معاير لفحص واعتماد كابلات UTP/FTP حتى Cat8 (2000 MHz) مع تقارير قبول رسمية لكل منفذ.',
      en: 'Latest calibrated analyzer certifying UTP/FTP links up to Cat8 (2000 MHz) with official per-port pass reports.',
    },
    image: asset('assets/from-company/equipment-fluke-dsx8000.jpg'),
  },
  {
    id: 'fluke-dsx5000',
    name: 'Fluke Networks DSX-5000',
    role: {
      ar: 'فحص واعتماد شبكات Cat6 / Cat6A',
      en: 'Cat6A CableAnalyzer™',
    },
    description: {
      ar: 'اعتماد سريع ودقيق لكابلات Cat6 و Cat6A (1000 MHz) في المباني الإدارية والجامعات والمستشفيات.',
      en: 'Fast, standards-compliant Cat6 & Cat6A (1000 MHz) certification for campuses, offices, and hospitals.',
    },
    image: asset('assets/from-company/equipment-fluke-dsx5000.jpg'),
  },
  {
    id: 'fluke-linkiq',
    name: 'Fluke Networks LinkIQ™ (LiQ)',
    role: {
      ar: 'فحص الكابلات و PoE والشبكات',
      en: 'Cable+Network & PoE Tester',
    },
    description: {
      ar: 'تشخيص أداء الكابلات حتى 10GBASE-T واختبار حمل الطاقة PoE+ ومنافذ السويتشات ميدانياً.',
      en: 'Verifies cable performance up to 10GBASE-T alongside active switch diagnostics and PoE+ load testing.',
    },
    image: asset('assets/from-company/equipment-fluke-linkiq.jpg'),
  },
  {
    id: 'otdr-fiber',
    name: 'OTDR Fiber (OptiFiber Pro)',
    role: {
      ar: 'فحص وتتبع أعطال الألياف الضوئية',
      en: 'Optical Time-Domain Reflectometer',
    },
    description: {
      ar: 'تحليل مسار الألياف الضوئية (Tier-2) وتحديد مواقع اللحامات والانحناءات والأعطال بدقة المتر.',
      en: 'Tier-2 optical fiber trace analysis pinpointing splice loss, macro-bends, and faults to the meter.',
    },
    image: asset('assets/from-company/equipment-otdr-fiber.jpg'),
  },
  {
    id: 'olts-fiber',
    name: 'OLTS Fiber (CertiFiber Pro)',
    role: {
      ar: 'اعتماد فقد الإشارة الضوئية (Tier-1)',
      en: 'Optical Loss Test Set',
    },
    description: {
      ar: 'قياس ثنائي الاتجاه لفقد الإدخال (Insertion Loss) وطول الألياف الضوئية لإصدار شهادات الاعتماد.',
      en: 'Bidirectional Tier-1 insertion loss and length certification for OM3/OM4/OS2 fiber links.',
    },
    image: asset('assets/from-company/equipment-olts-fiber.jpg'),
  },
  {
    id: 'fujikura-fsm70r',
    name: 'Fujikura FSM-70R+',
    role: {
      ar: 'جهاز لحام الألياف الضوئية',
      en: 'Precision Fiber Fusion Splicer',
    },
    description: {
      ar: 'لحام ألياف ضوئية صناعي عالي الدقة لضمان أقل فقد إشارة في شبكات الـ Backbone ومراكز البيانات.',
      en: 'Industrial fusion splicer delivering ultra-low splice loss across enterprise fiber backbones.',
    },
    image: asset('assets/from-company/equipment-fujikura-fsm70r.jpg'),
  },
  {
    id: 'fitel-s178',
    name: 'FITEL S178',
    role: {
      ar: 'جهاز لحام ألياف ضوئية ميداني',
      en: 'Core-Alignment Fusion Splicer',
    },
    description: {
      ar: 'أداء ميداني سريع وموثوق في لحام الألياف الضوئية للربط بين المباني والجامعات والمشاريع الكبرى.',
      en: 'Fast, field-proven core-alignment splicer for multi-building campus and enterprise fiber deployments.',
    },
    image: asset('assets/from-company/equipment-fitel-s178.jpg'),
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
      { ar: 'فحص وتشخيص دوري للشبكات والألياف بأحدث الأجهزة الهندسية', en: 'Periodic network & fiber diagnostics with certified test instruments' },
      { ar: 'صيانة وقائية لأنظمة CCTV والتحكم بالدخول والتيار الخفيف', en: 'Preventive servicing for CCTV, Access Control & low-current' },
      { ar: 'صيانة موسمية للمكيفات المركزية ووحدات التبريد الدقيق', en: 'Seasonal Central HVAC & In-Room/In-Row cooling maintenance' },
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
      { ar: 'فحص شامل للألياف الضوئية ولحام طوارئ ميداني سريع', en: 'Emergency optical fiber testing & rapid fusion splicing' },
      { ar: 'تقارير امتثال هندسية شهرية معتمدة للإدارة والتدقيق', en: 'Executive monthly SLA & compliance audit reporting' },
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-fluke',
    question: {
      ar: 'هل تشمل مشاريع الشبكات اختبارات فحص واعتماد رسمية للنحاس والألياف الضوئية؟',
      en: 'Do your cabling & fiber projects include official copper and optical certification reports?',
    },
    answer: {
      ar: 'نعم، نمتلك في السلك الذهبي منظومة فحص واعتماد متكاملة من Fluke Networks لفحص النحاس والألياف الضوئية (Tier-1 و Tier-2)، ونسلّم تقارير قبول رسمية معتمدة لكل منفذ عند تسليم المشروع.',
      en: 'Yes. Golden Wire operates a complete Fluke Networks copper and optical fiber (Tier-1 & Tier-2) testing suite, delivering official per-port pass reports at handover.',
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
      ar: 'هل توفرون حلول التكييف المركزي والتبريد الدقيق (In-Room & In-Row Cooling)؟',
      en: 'Do you handle both commercial Central HVAC and In-Room / In-Row Data Center cooling?',
    },
    answer: {
      ar: 'نعم، ننفذ أنظمة التكييف المركزي VRF/VRV والتشيلرات للمباني الإدارية والتجارية، إضافة إلى حلول التبريد الدقيق لغرف الخوادم ومراكز البيانات بنظامي In-Room Cooling و In-Row Cooling للعمل المتواصل 24/7.',
      en: 'Yes. We engineer and install commercial VRF/VRV and chiller central systems, alongside 24/7 Data Center precision cooling using both In-Room Cooling and In-Row Cooling architectures.',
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
    id: 'client-jib',
    name: { ar: 'البنك الإسلامي الأردني', en: 'Jordan Islamic Bank' },
    sector: { ar: 'القطاع المصرفي', en: 'Banking & Finance' },
    logo: asset('assets/from-company/clients/client-10-jordan-islamic-bank.jpg'),
  },
  {
    id: 'client-rms',
    name: { ar: 'الخدمات الطبية الملكية', en: 'Royal Medical Services' },
    sector: { ar: 'القطاع الصحي والعسكري', en: 'Healthcare & Medical' },
    logo: asset('assets/from-company/clients/client-11-royal-medical-services.jpg'),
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
    title: { ar: 'تنفيذ معتمد واختبارات فحص شاملة', en: 'Turnkey Execution & Certified Testing' },
    description: {
      ar: 'تنفيذ احترافي بفريق معتمد مع لحام الألياف الضوئية وفحص واعتماد كافة النقاط بأحدث الأجهزة الهندسية واختبارات التحميل.',
      en: 'Clean installation by certified engineers, precision fiber splicing, comprehensive diagnostic certification, and load testing.',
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
