import type {
  ClientItem,
  CompanyInfo,
  EquipmentItem,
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
    ar: 'شركة أردنية رائدة في البنية التحتية للشبكات ومراكز البيانات، كاميرات المراقبة والتيار الخفيف، المكيفات المركزية، والمولدات الكهربائية وأنظمة UPS.',
    en: 'Leading Jordanian engineering partner for enterprise networking & data centers, CCTV & low-current systems, central HVAC, and electrical generators & UPS.',
  },
  phoneDisplay: '+962 79 698 6219',
  phoneHref: '+962796986219',
  whatsappNumber: '962796986219',
  email: 'moh.jaraa@goldenwire.net',
  branches: [
    {
      label: { ar: 'الفرع الرئيسي — عمّان', en: 'Main Branch — Amman' },
      address: {
        ar: 'شارع الحرية، عمارة رقم 272، الطابق الأول، عمّان، الأردن',
        en: 'Al-Hurreya Street, Building No. 272, 1st Floor, Amman, Jordan',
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

export const TRUST_METRICS: { value: string; label: LocalizedText }[] = [
  {
    value: '9+',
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
    label: {
      ar: 'فروع في عمّان ومادبا لتغطية كافة محافظات المملكة',
      en: 'Branches in Amman & Madaba Serving All of Jordan',
    },
  },
  {
    value: '100%',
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
      ar: 'تمديدات Cat6 إلى Cat8 وألياف ضوئية معتمدة بأجهزة Fluke DSX-8000',
      en: 'Cat6–Cat8, fiber splicing & turnkey data centers certified with Fluke DSX-8000',
    },
    description: {
      ar: 'تصميم وتنفيذ شبكات الحاسوب والكابلات المهيكلة (Cat6 / Cat6A / Cat7 / Cat7A / Cat8 والألياف الضوئية) وتجهيز غرف الخوادم ومراكز البيانات ومراكز البيانات المصغرة (Micro Data Centers) بفريق لحام ألياف ضوئية متخصص واختبار كل نقطة بأجهزة Fluke Networks DSX-8000.',
      en: 'Turnkey design, supply, and implementation of Cat6 through Cat8 copper and fiber-optic structured cabling, Micro Data Centers, full server room engineering, fusion splicing (Fujikura & FITEL), and Fluke Networks DSX-8000 certification.',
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
        ar: 'اختبار واعتماد كافة نقاط الشبكة وإصدار تقارير فحص Fluke Networks DSX-8000',
        en: 'Per-port UTP, FTP & Fiber certification reports via Fluke Networks DSX-8000',
      },
    ],
    standards: ['Fluke DSX-8000', 'Cat6A / Cat7 / Cat8', 'Fujikura & FITEL', 'Micro Data Center'],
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
      ar: 'تكييف مركزي عالي الكفاءة وتبريد دقيق لغرف السيرفرات والمنشآت',
      en: 'High-efficiency central air conditioning & 24/7 server room thermal control',
    },
    description: {
      ar: 'دراسة الأحمال الحرارية وتوريد وتركيب أنظمة التكييف المركزي (VRF / VRV، الباكج، التكييف المخفي Ducted Split) وحلول التبريد الدقيق لغرف الخوادم ومراكز البيانات لضمان استقرار الأجهزة الإلكترونية وتوفير الطاقة.',
      en: 'Thermal load engineering, supply, and installation of VRF/VRV central air conditioning, package and concealed ducted units, plus precision cooling designed for server rooms and mission-critical IT infrastructure.',
    },
    specs: [
      {
        ar: 'أنظمة التكييف المركزي المتغير (VRF / VRV) الموفرة للطاقة بتقنية Inverter',
        en: 'Energy-saving Inverter VRF/VRV multi-zone central air conditioning systems',
      },
      {
        ar: 'تبريد دقيق ومستمر لغرف الخوادم ومراكز البيانات (Precision Cooling 24/7)',
        en: '24/7 precision cooling engineered specifically for data centers & server rooms',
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
    standards: ['ASHRAE Standards', 'Inverter VRF/VRV', 'Precision Cooling', 'SMACNA Ducting'],
    deliverables: [
      { ar: 'حساب الأحمال الحرارية للمنشأة وغرف السيرفرات', en: 'Facility & Server Room Thermal Load Study' },
      { ar: 'مخططات الدكت وتوزيع مخارج الهواء', en: 'Ducting & Airflow Distribution Plans' },
      { ar: 'اختبار التبريد وموازنة التدفق والتشغيل', en: 'Testing, Commissioning & Air Balancing' },
    ],
    metricLabel: { ar: 'كفاءة التشغيل', en: 'Operating Efficiency' },
    metricValue: 'Inverter VRF',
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
  { id: 'power', label: { ar: 'المولدات واللوحات الكهربائية', en: 'Generators & Power' } },
];

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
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
    id: 'project-02',
    category: 'cabling',
    title: {
      ar: 'تنظيم مسارات كابلات الشبكة داخل خزانة مركز البيانات المصغر',
      en: 'Precision Structured Cabling Harness in Micro Data Center',
    },
    summary: {
      ar: 'ترتيب وتثبيت حزم كابلات الشبكة والربط الداخلي بمسارات هندسية واضحة تسهل الصيانة والتوسع المستقبلي.',
      en: 'Color-coded structured cabling bundles cleanly routed inside a Micro Data Center cabinet for effortless maintenance.',
    },
    date: { ar: 'الكابلات المهيكلة', en: 'Structured Cabling' },
    location: { ar: 'الأردن', en: 'Jordan' },
    image: asset('assets/from-company/project-02-micro-datacenter-4.jpg'),
    imageAlt: {
      ar: 'تنظيم وتمديد كابلات الشبكة داخل خزانة مركز البيانات المصغر',
      en: 'Precision orange structured cabling harness inside Micro Data Center rack',
    },
    tags: [
      { ar: 'تنظيم كابلات', en: 'Cable Dressing' },
      { ar: 'معايير احترافية', en: 'TIA Standard' },
    ],
    sourceUrl: 'https://www.facebook.com/profile.php?id=100089496614310',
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
