import type { Lang } from '../types';

export const UI_COPY: Record<
  Lang,
  {
    skipToContent: string;
    nav: {
      services: string;
      estimators: string;
      showcase: string;
      packages: string;
      faq: string;
      quote: string;
      companyProfile: string;
      requestQuote: string;
    };
    hero: {
      eyebrow: string;
      titleLine1: string;
      titleHighlight: string;
      subtitle: string;
      primaryCta: string;
      whatsappCta: string;
      profileCta: string;
      cardTitle: string;
      cardSubtitle: string;
      cardBadge: string;
    };
    services: {
      eyebrow: string;
      title: string;
      subtitle: string;
      specsHeading: string;
      deliverablesHeading: string;
      standardsHeading: string;
      requestThisService: string;
    };
    estimators: {
      eyebrow: string;
      title: string;
      subtitle: string;
      tabPower: string;
      tabNetwork: string;
      disclaimer: string;
      power: {
        workstations: string;
        servers: string;
        hvacTons: string;
        runtime: string;
        runtimes: { id: string; label: string }[];
        estLoadKw: string;
        recUpsKva: string;
        recGenKva: string;
        recAts: string;
        upsOnlyNote: string;
        headroomNote: string;
        cta: string;
      };
      network: {
        drops: string;
        cameras: string;
        retention: string;
        daysUnit: string;
        recSwitches: string;
        recNvr: string;
        estStorage: string;
        flukeCert: string;
        patchPanels: string;
        cta: string;
      };
    };
    showcase: {
      eyebrow: string;
      title: string;
      subtitle: string;
      visitFacebook: string;
      viewDetails: string;
      closeModal: string;
      sourcePost: string;
      challengeHeading: string;
      solutionHeading: string;
      standardsHeading: string;
      requestSimilar: string;
      sliderInstruction: string;
    };
    packages: {
      eyebrow: string;
      title: string;
      subtitle: string;
      slaLabel: string;
      visitsLabel: string;
      cta: string;
    };
    methodology: {
      eyebrow: string;
      title: string;
      subtitle: string;
      equipmentEyebrow: string;
      equipmentTitle: string;
      equipmentSubtitle: string;
      clientsEyebrow: string;
      clientsTitle: string;
      clientsSubtitle: string;
    };
    faq: {
      eyebrow: string;
      title: string;
      subtitle: string;
    };
    profile: {
      modalTitle: string;
      modalSubtitle: string;
      printButton: string;
      closeButton: string;
      tenderTag: string;
      overviewHeading: string;
      servicesHeading: string;
      equipmentHeading: string;
      clientsHeading: string;
      branchesHeading: string;
    };
    quote: {
      eyebrow: string;
      title: string;
      subtitle: string;
      prefillNotice: string;
      step1: string;
      step2: string;
      step3: string;
      nameLabel: string;
      namePlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      companyLabel: string;
      companyPlaceholder: string;
      cityLabel: string;
      notesLabel: string;
      notesPlaceholder: string;
      summaryTitle: string;
      summaryEmpty: string;
      selectedServices: string;
      facilityLabel: string;
      locationLabel: string;
      submitWhatsapp: string;
      copySummary: string;
      copied: string;
      errorServices: string;
      errorName: string;
      errorPhone: string;
      successToast: string;
    };
    footer: {
      quickLinks: string;
      ourServices: string;
      contactUs: string;
      followFacebook: string;
      followInstagram: string;
      downloadProfile: string;
      rights: string;
    };
    floating: {
      whatsapp: string;
      call: string;
    };
  }
> = {
  ar: {
    skipToContent: 'الانتقال إلى المحتوى الرئيسي',
    nav: {
      services: 'الخدمات',
      estimators: 'الحاسبة الهندسية',
      showcase: 'أعمالنا',
      packages: 'عقود الصيانة',
      faq: 'الأسئلة الشائعة',
      quote: 'عرض سعر',
      companyProfile: 'ملف الشركة PDF',
      requestQuote: 'اطلب عرض سعر',
    },
    hero: {
      eyebrow: 'شريككم الهندسي المعتمد في الأردن • عمّان ومادبا',
      titleLine1: 'بنية تحتية هندسية متكاملة',
      titleHighlight: 'بمعايير الجودة الذهبية',
      subtitle:
        'في السلك الذهبي لتجارة المعدات الإلكترونية، نصمم وننفذ شبكات الإنترنت ومراكز البيانات المفحوصة بأحدث الأجهزة الهندسية، أنظمة كاميرات المراقبة والتيار الخفيف، المكيفات المركزية والتبريد الدقيق، والمولدات الكهربائية وأنظمة UPS بتسليم مفتاح ومعاينة ميدانية مجانية.',
      primaryCta: 'اطلب عرض سعر هندسي',
      whatsappCta: 'تواصل عبر واتساب',
      profileCta: 'ملف الشركة (PDF / طباعة)',
      cardTitle: 'منظومة هندسية متكاملة للمشاريع',
      cardSubtitle: 'معاينة مجانية • تنفيذ • فحص Fluke • صيانة SLA',
      cardBadge: 'جاهزية فورية للمشاريع',
    },
    services: {
      eyebrow: 'قطاعاتنا الأساسية',
      title: 'أربع ركائز هندسية تغطي كامل احتياجات منشأتك',
      subtitle:
        'اختر أي قطاع لاستعراض المواصفات الفنية، معايير التنفيذ، والمخرجات المعتمدة التي نقدمها في كل مشروع.',
      specsHeading: 'نطاق الأعمال والمواصفات الفنية',
      deliverablesHeading: 'ما تستلمه عند التسليم',
      standardsHeading: 'المعايير والتقنيات المعتمدة',
      requestThisService: 'اطلب عرض سعر لهذه الخدمة',
    },
    estimators: {
      eyebrow: 'أدوات التخطيط الهندسي الفوري',
      title: 'احسب احتياجات منشأتك بدقة قبل طلب العرض',
      subtitle:
        'حاسبات هندسية تفاعلية لتقدير قدرات المولدات وأنظمة UPS، أو تحديد سويتشات PoE ومساحة تخزين كاميرات المراقبة وفحص Fluke.',
      tabPower: 'حاسبة المولدات وأنظمة UPS',
      tabNetwork: 'حاسبة الشبكات وكاميرات المراقبة',
      disclaimer:
        'ملاحظة: الأرقام الناتجة [تقديرية] لأغراض التخطيط الأولي، ويتم اعتماد القياسات النهائية عبر المعاينة الميدانية المجانية.',
      power: {
        workstations: 'عدد محطات العمل / أجهزة الحاسوب',
        servers: 'عدد الخوادم (Servers / Racks)',
        hvacTons: 'أحمال التكييف الحرج (طن تبريد)',
        runtime: 'مدة التشغيل الاحتياطي المطلوبة',
        runtimes: [
          { id: '15m', label: '15 دقيقة (UPS فقط)' },
          { id: '1h', label: '1 ساعة (UPS ممتد)' },
          { id: '4h', label: '4 ساعات (UPS + مولد)' },
          { id: '8h+', label: '+8 ساعات (مولد ديزل + ATS)' },
        ],
        estLoadKw: 'الحمل الفعلي [تقديري]',
        recUpsKva: 'قدرة UPS الموصى بها [تقديري]',
        recGenKva: 'قدرة المولد الموصى بها [تقديري]',
        recAts: 'لوحة التحويل (ATS) المقترحة',
        upsOnlyNote: 'نظام Online UPS كافٍ (مولد اختياري)',
        headroomNote: 'شامل هامش أمان هندسي 25% ومعامل قدرة 0.8',
        cta: 'اطلب عرض سعر لهذه المواصفة',
      },
      network: {
        drops: 'عدد نقاط الشبكة (RJ45 / Fiber)',
        cameras: 'عدد كاميرات المراقبة (IP 4K)',
        retention: 'مدة حفظ التسجيلات',
        daysUnit: 'يوم',
        recSwitches: 'سويتشات PoE+ المقترحة [تقديري]',
        recNvr: 'جهاز التسجيل (NVR) المقترح',
        estStorage: 'مساحة التخزين (H.265+) [تقديري]',
        flukeCert: 'نقاط الفحص والاعتماد الهندسي',
        patchPanels: 'لوحات الربط (24-Port Patch Panels)',
        cta: 'اطلب عرض سعر لهذه المواصفة',
      },
    },
    showcase: {
      eyebrow: 'من أرض الواقع — صور ودراسات حالة حقيقية',
      title: 'معرض أعمالنا الميدانية في الأردن',
      subtitle:
        'لقطات فعلية من تنفيذ فريق السلك الذهبي لمراكز البيانات المصغرة، الكابلات المهيكلة، اختبارات Fluke الميدانية، والمولدات واللوحات الكهربائية.',
      visitFacebook: 'زيارة صفحتنا الرسمية على فيسبوك',
      viewDetails: 'دراسة الحالة والتفاصيل',
      closeModal: 'إغلاق',
      sourcePost: 'تابعنا على فيسبوك',
      challengeHeading: 'التحدي الهندسي',
      solutionHeading: 'الحل المنفّذ',
      standardsHeading: 'المعايير والمعدات المستخدمة',
      requestSimilar: 'اطلب مشروعاً مماثلاً',
      sliderInstruction: 'اسحب للمقارنة بين قبل وبعد',
    },
    packages: {
      eyebrow: 'عقود الصيانة السنوية (AMC) واتفاقيات SLA',
      title: 'باقات صيانة وقائية تضمن استمرارية منشأتك',
      subtitle:
        'خطط مرنة للشركات والمؤسسات ومراكز البيانات تشمل الزيارات الدورية، فحوصات Fluke، صيانة التكييف والمولدات وزمن استجابة مضمون.',
      slaLabel: 'زمن الاستجابة',
      visitsLabel: 'الزيارات الوقائية',
      cta: 'اطلب عرض سعر لهذه الباقة',
    },
    methodology: {
      eyebrow: 'كيف نعمل',
      title: 'منهجية هندسية موثّقة من المعاينة وحتى التسليم',
      subtitle:
        'نلتزم بخطوات واضحة تشمل المعاينة المجانية، المخططات التنفيذية، الاختبار المعتمد، والتوثيق الكامل (As-Built) لضمان أعلى موثوقية.',
      equipmentEyebrow: 'معداتنا الميدانية المعتمدة',
      equipmentTitle: 'أحدث أجهزة الفحص ولحام الألياف الضوئية العالمية',
      equipmentSubtitle:
        'لا نكتفي بالتركيب؛ بل نفحص ونوثّق كل وصلة شبكة وليف ضوئي بأحدث الأجهزة المعايرة عالمياً.',
      clientsEyebrow: 'ثقة المؤسسات الوطنية',
      clientsTitle: 'جهات حكومية وجامعات ومؤسسات كبرى وثقت بالسلك الذهبي',
      clientsSubtitle:
        'نفخر بتنفيذ مشاريع البنية التحتية والشبكات والطاقة لنخبة من أبرز المؤسسات والجامعات وشركات المرافق في المملكة الأردنية الهاشمية.',
    },
    faq: {
      eyebrow: 'أسئلة شائعة للمهندسين والمشتريات',
      title: 'إجابات واضحة حول التنفيذ والفحص والضمان',
      subtitle:
        'أبرز الاستفسارات التي تصلنا من مدراء تقنية المعلومات وأقسام المشتريات والعطاءات في الأردن.',
    },
    profile: {
      modalTitle: 'ملف الشركة التعريفي (جاهز للعطاءات و RFP)',
      modalSubtitle: 'نسخة رسمية مختصرة قابلة للطباعة أو الحفظ بصيغة PDF لتقديمها لأقسام المشتريات والعطاءات.',
      printButton: 'طباعة / حفظ كـ PDF',
      closeButton: 'إغلاق',
      tenderTag: 'وثيقة تعريفية معتمدة للعطاءات والمشتريات • RFP / Tender Profile',
      overviewHeading: 'نبذة عن الشركة',
      servicesHeading: 'القطاعات الهندسية الأساسية',
      equipmentHeading: 'أجهزة الفحص ولحام الألياف المعتمدة',
      clientsHeading: 'أبرز العملاء والمؤسسات',
      branchesHeading: 'الفروع وبيانات التواصل الرسمية',
    },
    quote: {
      eyebrow: 'عرض سعر ذكي وفوري',
      title: 'جهّز طلب عرض السعر خلال دقيقة واحدة',
      subtitle:
        'حدد الخدمات المطلوبة ونوع المنشأة والمدينة، وسيتم تجهيز ملخص هندسي منسّق لإرساله مباشرة إلى فريقنا عبر واتساب.',
      prefillNotice: 'تمت إضافة المواصفة المختارة تلقائياً إلى تفاصيل طلبك:',
      step1: '1. اختر الخدمات المطلوبة',
      step2: '2. نوع المنشأة والموقع',
      step3: '3. بيانات التواصل والتفاصيل',
      nameLabel: 'الاسم الكامل *',
      namePlaceholder: 'مثال: م. أحمد العلي',
      phoneLabel: 'رقم الهاتف / واتساب *',
      phonePlaceholder: '079 698 6219',
      companyLabel: 'اسم الشركة أو المؤسسة (اختياري)',
      companyPlaceholder: 'مثال: شركة الأفق للصناعات',
      cityLabel: 'المدينة',
      notesLabel: 'ملاحظات إضافية (اختياري)',
      notesPlaceholder: 'عدد نقاط الشبكة، عدد الكاميرات، قدرة المولد أو مساحة المبنى...',
      summaryTitle: 'ملخص طلب عرض السعر',
      summaryEmpty: 'اختر خدمة واحدة على الأقل لتكوين ملخص طلبك الفوري.',
      selectedServices: 'الخدمات المختارة',
      facilityLabel: 'نوع المنشأة',
      locationLabel: 'الموقع',
      submitWhatsapp: 'إرسال الطلب عبر واتساب',
      copySummary: 'نسخ الملخص',
      copied: 'تم النسخ!',
      errorServices: 'يرجى اختيار خدمة واحدة على الأقل.',
      errorName: 'يرجى إدخال الاسم الكامل.',
      errorPhone: 'يرجى إدخال رقم هاتف صحيح للتواصل.',
      successToast: 'تم تجهيز طلب عرض السعر بنجاح وفتح واتساب.',
    },
    footer: {
      quickLinks: 'روابط سريعة',
      ourServices: 'خدماتنا الهندسية',
      contactUs: 'الفروع والتواصل',
      followFacebook: 'صفحتنا على فيسبوك',
      followInstagram: 'إنستغرام',
      downloadProfile: 'ملف الشركة (PDF / طباعة)',
      rights: 'جميع الحقوق محفوظة © السلك الذهبي لتجارة المعدات الإلكترونية',
    },
    floating: {
      whatsapp: 'واتساب مباشر',
      call: 'اتصال هاتفي',
    },
  },
  en: {
    skipToContent: 'Skip to main content',
    nav: {
      services: 'Services',
      estimators: 'Estimators',
      showcase: 'Projects',
      packages: 'AMC / SLA',
      faq: 'FAQ',
      quote: 'Quote',
      companyProfile: 'Company Profile',
      requestQuote: 'Request Quote',
    },
    hero: {
      eyebrow: 'Trusted Engineering Partner in Jordan • Amman & Madaba',
      titleLine1: 'Turnkey Engineering Infrastructure',
      titleHighlight: 'Built to the Golden Standard',
      subtitle:
        'Golden Wire Electronic Equipment Trading designs and delivers certified enterprise networking & data centers, CCTV & low-current systems, central & precision HVAC, and backup generators & UPS — backed by free site surveys and full documentation.',
      primaryCta: 'Request Engineering Quote',
      whatsappCta: 'WhatsApp Direct',
      profileCta: 'Company Profile (PDF)',
      cardTitle: 'Integrated B2B Infrastructure Suite',
      cardSubtitle: 'Free Survey • Turnkey Build • Fluke Test • SLA',
      cardBadge: 'Turnkey Delivery Ready',
    },
    services: {
      eyebrow: 'Core Divisions',
      title: 'Four Engineering Pillars Under One Roof',
      subtitle:
        'Select any division to explore detailed technical specifications, industry standards, and project deliverables.',
      specsHeading: 'Scope & Technical Specifications',
      deliverablesHeading: 'Project Handover Deliverables',
      standardsHeading: 'Standards & Technologies',
      requestThisService: 'Request Quote for This Division',
    },
    estimators: {
      eyebrow: 'Interactive Engineering Tools',
      title: 'Size Your Infrastructure Before Requesting a Proposal',
      subtitle:
        'Use our real-time B2B engineering calculators to estimate UPS/Generator kVA capacity or PoE switch ports, NVR storage, and Fluke test scope.',
      tabPower: 'UPS & Generator Load Estimator',
      tabNetwork: 'Network & CCTV Sizing Estimator',
      disclaimer:
        'Note: Calculated outputs are [estimated] for preliminary planning; exact sizing is finalized during our free on-site engineering survey.',
      power: {
        workstations: 'Workstations / Office PCs',
        servers: 'Servers / Network Racks',
        hvacTons: 'Critical HVAC Cooling (Tons)',
        runtime: 'Desired Backup Runtime',
        runtimes: [
          { id: '15m', label: '15 min (UPS Only)' },
          { id: '1h', label: '1 hr (Extended UPS)' },
          { id: '4h', label: '4 hrs (UPS + Gen)' },
          { id: '8h+', label: '8h+ (Diesel Gen + ATS)' },
        ],
        estLoadKw: 'Active Load [estimated]',
        recUpsKva: 'Recommended UPS [estimated]',
        recGenKva: 'Recommended Generator [estimated]',
        recAts: 'Recommended ATS Panel',
        upsOnlyNote: 'Online UPS sufficient (Generator optional)',
        headroomNote: 'Includes 25% engineering headroom at 0.8 PF',
        cta: 'Request Quote for This Spec',
      },
      network: {
        drops: 'RJ45 / Fiber Network Drops',
        cameras: 'IP Surveillance Cameras (4K)',
        retention: 'Video Retention Policy',
        daysUnit: 'days',
        recSwitches: 'PoE+ Switches [estimated]',
        recNvr: 'Recommended NVR Channels',
        estStorage: 'H.265+ Storage [estimated]',
        flukeCert: 'Certified Network & Fiber Links',
        patchPanels: '24-Port Patch Panels',
        cta: 'Request Quote for This Spec',
      },
    },
    showcase: {
      eyebrow: 'From the Field — Real Photography & Case Studies',
      title: 'Our Real Field Projects Across Jordan',
      subtitle:
        'Authentic photography of Golden Wire Micro Data Centers, structured cabling dressing, live Fluke testing, industrial generators, and electrical control panels.',
      visitFacebook: 'Visit Official Facebook Page',
      viewDetails: 'View Case Study',
      closeModal: 'Close',
      sourcePost: 'Follow on Facebook',
      challengeHeading: 'Engineering Challenge',
      solutionHeading: 'Delivered Solution',
      standardsHeading: 'Standards & Equipment Used',
      requestSimilar: 'Request a Similar Project',
      sliderInstruction: 'Drag to compare before & after',
    },
    packages: {
      eyebrow: 'Annual Maintenance Contracts (AMC) & SLA Tiers',
      title: 'Preventive Maintenance Built for Zero-Downtime Operations',
      subtitle:
        'Structured B2B service tiers covering scheduled visits, Fluke diagnostics, CCTV audits, HVAC servicing, and generator/UPS load readiness.',
      slaLabel: 'SLA Response',
      visitsLabel: 'Preventive Visits',
      cta: 'Request Quote for This Tier',
    },
    methodology: {
      eyebrow: 'How We Deliver',
      title: 'Disciplined Engineering From Free Survey to As-Built Handover',
      subtitle:
        'Every project follows a documented quality lifecycle including shop drawings, certified testing, and full as-built documentation.',
      equipmentEyebrow: 'Certified Field Instrumentation',
      equipmentTitle: 'Industry-Leading Testing & Fiber Splicing Equipment',
      equipmentSubtitle:
        'We certify every copper and fiber link on-site using calibrated global-standard instruments.',
      clientsEyebrow: 'Institutional Trust',
      clientsTitle: 'Trusted by Leading Jordanian Institutions & Enterprises',
      clientsSubtitle:
        'Proud to deliver mission-critical network, data center, and power infrastructure for universities, government bodies, and national utilities across Jordan.',
    },
    faq: {
      eyebrow: 'Engineering & Procurement FAQ',
      title: 'Clear Answers on Testing, Coverage & Warranties',
      subtitle:
        'Key technical and commercial questions frequently asked by IT directors and procurement teams across Jordan.',
    },
    profile: {
      modalTitle: 'Company Profile (RFP & Tender Ready)',
      modalSubtitle: 'Print-optimized official corporate summary ready to save as PDF for procurement and tender submissions.',
      printButton: 'Print / Save as PDF',
      closeButton: 'Close',
      tenderTag: 'Official Corporate & Tender Capability Profile • RFP Ready',
      overviewHeading: 'Corporate Overview',
      servicesHeading: 'Core Engineering Divisions',
      equipmentHeading: 'Certified Testing & Splicing Inventory',
      clientsHeading: 'Selected Institutional Clients',
      branchesHeading: 'Official Branches & Contacts',
    },
    quote: {
      eyebrow: 'Smart Instant Quote',
      title: 'Build Your Engineering Quote in 60 Seconds',
      subtitle:
        'Select your required systems, facility type, and city to generate a structured engineering brief ready to send via WhatsApp.',
      prefillNotice: 'Your selected engineering specification was pre-filled:',
      step1: '1. Select Required Services',
      step2: '2. Facility Type & City',
      step3: '3. Contact Details & Notes',
      nameLabel: 'Full Name *',
      namePlaceholder: 'e.g. Eng. Ahmad Al-Ali',
      phoneLabel: 'Phone / WhatsApp *',
      phonePlaceholder: '+962 79 698 6219',
      companyLabel: 'Company or Organization (Optional)',
      companyPlaceholder: 'e.g. Horizon Industrial Co.',
      cityLabel: 'City',
      notesLabel: 'Additional Technical Notes (Optional)',
      notesPlaceholder: 'Number of network points, cameras, generator kVA, or facility area...',
      summaryTitle: 'Live Quote Summary',
      summaryEmpty: 'Select at least one service to build your instant quote summary.',
      selectedServices: 'Selected Divisions',
      facilityLabel: 'Facility Type',
      locationLabel: 'Location',
      submitWhatsapp: 'Send Request via WhatsApp',
      copySummary: 'Copy Summary',
      copied: 'Copied!',
      errorServices: 'Please select at least one engineering service.',
      errorName: 'Please enter your full name.',
      errorPhone: 'Please enter a valid contact phone number.',
      successToast: 'Quote summary prepared and opened in WhatsApp.',
    },
    footer: {
      quickLinks: 'Quick Links',
      ourServices: 'Engineering Divisions',
      contactUs: 'Branches & Contact',
      followFacebook: 'Facebook Page',
      followInstagram: 'Instagram',
      downloadProfile: 'Company Profile (PDF)',
      rights: 'All rights reserved © Golden Wire Electronic Equipment Trading',
    },
    floating: {
      whatsapp: 'WhatsApp Us',
      call: 'Call Now',
    },
  },
};
