import type { Lang } from '../types';

export const UI_COPY: Record<
  Lang,
  {
    skipToContent: string;
    nav: {
      services: string;
      showcase: string;
      methodology: string;
      clients: string;
      quote: string;
      contact: string;
      requestQuote: string;
    };
    hero: {
      eyebrow: string;
      titleLine1: string;
      titleHighlight: string;
      subtitle: string;
      primaryCta: string;
      whatsappCta: string;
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
    showcase: {
      eyebrow: string;
      title: string;
      subtitle: string;
      visitFacebook: string;
      viewDetails: string;
      closeModal: string;
      sourcePost: string;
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
    quote: {
      eyebrow: string;
      title: string;
      subtitle: string;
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
      services: 'الخدمات الهندسية',
      showcase: 'أعمالنا الميدانية',
      methodology: 'منهجية ومعداتنا',
      clients: 'عملاؤنا',
      quote: 'اطلب عرض سعر',
      contact: 'تواصل معنا',
      requestQuote: 'اطلب عرض سعر',
    },
    hero: {
      eyebrow: 'شريككم الهندسي المعتمد في الأردن • عمّان ومادبا',
      titleLine1: 'بنية تحتية هندسية متكاملة',
      titleHighlight: 'بمعايير الجودة الذهبية',
      subtitle:
        'في السلك الذهبي لتجارة المعدات الإلكترونية، نصمم وننفذ شبكات الإنترنت ومراكز البيانات المفحوصة بأجهزة Fluke DSX-8000، أنظمة كاميرات المراقبة والتيار الخفيف، المكيفات المركزية، والمولدات الكهربائية وأنظمة UPS بتسليم مفتاح ومعاينة ميدانية مجانية.',
      primaryCta: 'اطلب عرض سعر هندسي',
      whatsappCta: 'تواصل مباشرة عبر واتساب',
      cardTitle: 'منظومة هندسية متكاملة للمشاريع',
      cardSubtitle: 'معاينة مجانية • تنفيذ • فحص Fluke • صيانة',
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
    showcase: {
      eyebrow: 'من أرض الواقع — صور حقيقية لمشاريعنا',
      title: 'معرض أعمالنا الميدانية في الأردن',
      subtitle:
        'لقطات فعلية من تنفيذ فريق السلك الذهبي لمراكز البيانات المصغرة، الكابلات المهيكلة، اختبارات Fluke الميدانية، والمولدات واللوحات الكهربائية.',
      visitFacebook: 'زيارة صفحتنا الرسمية على فيسبوك',
      viewDetails: 'عرض الصورة والتفاصيل',
      closeModal: 'إغلاق',
      sourcePost: 'تابعنا على فيسبوك',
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
    quote: {
      eyebrow: 'عرض سعر ذكي وفوري',
      title: 'جهّز طلب عرض السعر خلال دقيقة واحدة',
      subtitle:
        'حدد الخدمات المطلوبة ونوع المنشأة والمدينة، وسيتم تجهيز ملخص هندسي منسّق لإرساله مباشرة إلى فريقنا عبر واتساب.',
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
      showcase: 'Field Projects',
      methodology: 'Equipment & Process',
      clients: 'Clients',
      quote: 'Request Quote',
      contact: 'Contact',
      requestQuote: 'Request Quote',
    },
    hero: {
      eyebrow: 'Trusted Engineering Partner in Jordan • Amman & Madaba',
      titleLine1: 'Turnkey Engineering Infrastructure',
      titleHighlight: 'Built to the Golden Standard',
      subtitle:
        'Golden Wire Electronic Equipment Trading designs and delivers Fluke DSX-8000 certified networking & data centers, CCTV & low-current systems, central HVAC, and backup generators & UPS — backed by free site surveys and full documentation.',
      primaryCta: 'Request Engineering Quote',
      whatsappCta: 'Chat on WhatsApp',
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
    showcase: {
      eyebrow: 'From the Field — Real Project Photography',
      title: 'Our Real Field Projects Across Jordan',
      subtitle:
        'Authentic photography of Golden Wire Micro Data Centers, structured cabling dressing, live Fluke testing, industrial generators, and electrical control panels.',
      visitFacebook: 'Visit Official Facebook Page',
      viewDetails: 'View Full Photo & Details',
      closeModal: 'Close',
      sourcePost: 'Follow on Facebook',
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
    quote: {
      eyebrow: 'Smart Instant Quote',
      title: 'Build Your Engineering Quote in 60 Seconds',
      subtitle:
        'Select your required systems, facility type, and city to generate a structured engineering brief ready to send via WhatsApp.',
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
      rights: 'All rights reserved © Golden Wire Electronic Equipment Trading',
    },
    floating: {
      whatsapp: 'WhatsApp Us',
      call: 'Call Now',
    },
  },
};
