import type { Lang } from "./language";
import { SANA_SOURCE } from "./sana";

export const PAGE_PATHS = {
  personal: "/personal-support",
  food: "/food-services",
  medical: "/medical-health",
  shelter: "/shelter-accommodation",
  recovery: "/recovery-reintegration",
  marriage: "/marriage-support",
  financial: "/financial-support",
  about: "/about",
} as const;

export type PageKey = keyof typeof PAGE_PATHS;
export type ServiceKey = Exclude<PageKey, "personal" | "about">;
export const SERVICE_KEYS: ServiceKey[] = ["food", "medical", "shelter", "recovery", "marriage", "financial"];

export type PageSection = {
  title: string;
  body: string[];
  bullets?: string[];
  source?: string;
};

export type PageContent = {
  navLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  intro: string;
  callout: string;
  sections: PageSection[];
};

export const COMMON_COPY = {
  en: {
    brand: "From the Streets, With Hope",
    brandSub: "SANA · Documented services & history",
    home: "Home",
    services: "Services",
    personal: "Personal request",
    about: "About & contact",
    menu: "Menu",
    close: "Close",
    toggle: "فارسی",
    switchLabel: "Switch to Persian",
    navigation: "Main navigation",
    skip: "Skip to main content",
    historical: "Historical record",
    reportBased: "Report-based record",
    personalBadge: "Independent personal request",
    contactTitle: "Questions about this record?",
    contactText: "Contact the initiative through its public Instagram account.",
    contactCta: "Open Instagram",
    footerNote:
      "SANA's organizational record is separate from the personal support request. Historical activities are not presented as current services.",
    footerPrivacy: "No third-party analytics or advertising cookies.",
  },
  fa: {
    brand: "از خیابان‌ها، با امید",
    brandSub: "جمعیت مردمی سنا · خدمات و تاریخچه مستند",
    home: "خانه",
    services: "خدمات",
    personal: "درخواست شخصی",
    about: "درباره و تماس",
    menu: "فهرست",
    close: "بستن",
    toggle: "English",
    switchLabel: "تغییر زبان به انگلیسی",
    navigation: "ناوبری اصلی",
    skip: "رفتن به محتوای اصلی",
    historical: "آرشیو فعالیت‌های گذشته",
    reportBased: "مستند بر اساس گزارش",
    personalBadge: "درخواست شخصی و مستقل",
    contactTitle: "پرسی درباره این آرشیو دارید؟",
    contactText: "از طریق حساب عمومی اینستاگرام با جمعیت در تماس باشید.",
    contactCta: "مشاهده اینستاگرام",
    footerNote:
      "سوابق سازمانی سنا از درخواست حمایت شخصی جداست. فعالیت‌های تاریخی به‌عنوان خدمات فعلی معرفی نمی‌شوند.",
    footerPrivacy: "بدون تحلیل‌گر شخص ثالث یا کوکی تبلیغاتی.",
  },
} as const;

export const HOME_COPY = {
  en: {
    eyebrow: "SANA · Mashhad",
    title: "Many paths of care. One documented history.",
    intro:
      "Explore the community services and historical record of جمعیت مردمی سنا, a public-benefit organization in Mashhad founded and officially active from 1396, with documented work focused on unhoused and street-living people.",
    scope:
      "Service pages describe historical activities in the 157-page report. They are not claims of current availability, capacity or impact.",
    servicesCta: "Explore documented services",
    aboutCta: "About the report",
    visualTitle: "A careful public record",
    visualText:
      "No beneficiary names, contact details, medical records or identifiable case histories are published. Archival examples are anonymized and historical.",
    servicesEyebrow: "Six areas of documented work",
    servicesTitle: "Services described in the report",
    servicesText: "Each page identifies its source pages and distinguishes documented history from current service availability.",
    personalEyebrow: "Separate from SANA's organizational work",
    personalTitle: "A personal support request",
    personalText:
      "Reza's request for basic living costs, food and his wife's medical visit is a voluntary personal appeal. It is not a SANA programme or a registered charity, and no tax deductibility is claimed.",
    personalCta: "Read the personal request",
    sourceEyebrow: "One source, carefully presented",
    sourceTitle: "Report-based impact without inflated claims",
    sourceText: `The site draws on «${SANA_SOURCE.reportTitle}». Figures are used only where supplied findings are clear. The food table's printed total is labelled without treating it as a count of unique beneficiaries.`,
    sourceCta: "Review the sources & contact",
  },
  fa: {
    eyebrow: "جمعیت مردمی سنا · مشهد",
    title: "مسیرهای گوناگون حمایت؛ یک تاریخچه مستند.",
    intro:
      "با خدمات اجتماعی و تاریخچه مستند جمعیت مردمی سنا آشنا شوید؛ سازمانی منفعت‌عمومی در مشهد که تأسیس و فعالیت رسمی آن از سال 1396 آغاز شده و فعالیت مستندش بر حمایت از افراد بی‌خانمان و ساکن در خیابان متمرکز بوده است.",
    scope:
      "صفحه‌های خدمات، فعالیت‌های تاریخی گزارش 157 صفحه‌ای را شرح می‌دهند و ادعایی درباره دسترسی، ظرفیت یا تأثیر فعلی ندارند.",
    servicesCta: "مشاهده خدمات مستند",
    aboutCta: "درباره گزارش",
    visualTitle: "یک آرشیو عمومی دقیق",
    visualText:
      "هیچ نام، اطلاعات تماس، جزئیات پزشکی یا شرح‌حال قابل‌شناسایی از مددجویان منتشر نمی‌شود. نمونه‌های آرشیوی ناشناس و تاریخی هستند.",
    servicesEyebrow: "شش حوزه فعالیت مستند",
    servicesTitle: "خدمات شرح‌داده‌شده در گزارش",
    servicesText: "هر صفحه منابع خود را مشخص می‌کند و تاریخچه مستند را از دسترسی فعلی به خدمات جدا نگه می‌دارد.",
    personalEyebrow: "جدا از فعالیت سازمانی سنا",
    personalTitle: "یک درخواست حمایت شخصی",
    personalText:
      "درخواست رضا برای هزینه‌های اولیه زندگی، غذا و ویزیت پزشکی همسرش یک درخواست داوطلبانه شخصی است؛ نه یک برنامه سنا و نه یک خیریه ثبت‌شده. هیچ ادعای معافیت مالیاتی نیز مطرح نمی‌شود.",
    personalCta: "مطالعه درخواست شخصی",
    sourceEyebrow: "یک منبع، با ارائه‌ای دقیق",
    sourceTitle: "آمار مستند بدون بزرگ‌نمایی",
    sourceText: `این وب‌سایت بر اساس «${SANA_SOURCE.reportTitle}» تهیه شده است. ارقام فقط در مواردی استفاده می‌شوند که یافته‌های تأییدشده روشن باشند. جمع چاپ‌شده جدول غذا بدون تفسیر آن به‌عنوان شمار افراد یکتا ارائه می‌شود.`,
    sourceCta: "بررسی منابع و تماس",
  },
} as const;

export const PAGES: Record<Lang, Record<PageKey, PageContent>> = {
  en: {
    personal: {
      navLabel: "Personal support",
      eyebrow: "Personal request · Separate from SANA",
      title: "Voluntary personal support for Reza",
      description: "A personal support request for Reza in Mashhad, clearly separate from SANA and not presented as a registered charity.",
      intro:
        "This is a voluntary personal request for Reza, a small coffee-shop owner in Mashhad facing urgent hardship. It concerns basic living costs, food and his wife's medical visit.",
      callout:
        "This is a personal request, not a registered charity and not a SANA organizational programme. No tax deductibility is claimed.",
      sections: [
        {
          title: "Why this request exists",
          body: [
            "The appeal asks for voluntary personal help with urgent basic needs. It is presented separately from every report-based organizational service on this website.",
          ],
        },
        {
          title: "No confusion with organizational support",
          body: [
            "Support for Reza must not be understood as a donation to SANA or as funding for SANA's food, medical, shelter, recovery, marriage or loan programmes.",
          ],
        },
        {
          title: "Payment clarity",
          body: [
            "No new payment or wallet details are published on this page. This website does not process payments or verify transactions. Existing payment details have not been changed by this expansion.",
          ],
        },
      ],
    },
    food: {
      navLabel: "Food services",
      eyebrow: "SANA · Food & nutrition",
      title: "Food services and nutrition support",
      description: "SANA's historical food and nutrition record, including page 76's six entries and carefully labelled printed total of 16,560.",
      intro:
        "The report documents food and nutrition programmes, cooking and Wednesday food distribution as historical activities supporting unhoused and street-living people.",
      callout: "These are documented historical activities, not a statement that food services are operating today.",
      sections: [
        {
          title: "Food and nutrition table",
          body: [
            `Page 76 contains six food/nutrition programme entries across ${SANA_SOURCE.foodYears.join(", ")}. The table's printed total is ${SANA_SOURCE.foodPrintedTotal.toLocaleString("en-US")}.`,
          ],
          source: "Source: report page 76",
        },
        {
          title: "How the printed total is presented",
          body: [
            "The supplied findings do not establish that 16,560 represents unique beneficiaries. It is therefore reproduced only as the total printed in the food/nutrition table, with its historical dates preserved.",
          ],
        },
        {
          title: "Wednesday food support",
          body: [
            "The report documents Wednesday food distribution, cooking activities and services to unhoused women.",
          ],
          source: "Source: report pages 152–155",
        },
      ],
    },
    medical: {
      navLabel: "Medical & health",
      eyebrow: "SANA · Medical & health",
      title: "Medical and health services",
      description: "SANA's documented clinic, dentistry, environmental health, MSF cooperation and medical referral history without invented patient counts.",
      intro: "Pages 98 and 99 describe medical service units and coordination or referral activity in the historical report.",
      callout: "No medical patient counts, current clinical capacity or present-day partnerships are claimed.",
      sections: [
        {
          title: "Medical service units listed in the report",
          body: ["Page 98 lists the following areas:"],
          bullets: [
            "Clinic and medical care",
            "Dentistry",
            "Environmental health",
            "Cooperation with Médecins Sans Frontières (MSF)",
          ],
          source: "Source: report page 98",
        },
        {
          title: "Coordination and referrals",
          body: ["Page 99 describes medical coordination and referrals as part of the documented support process."],
          source: "Source: report page 99",
        },
        {
          title: "A limited historical account",
          body: [
            "The MSF reference is included only because it is listed in the supplied report findings. It is not presented as a current partnership or endorsement.",
          ],
        },
      ],
    },
    shelter: {
      navLabel: "Shelter & accommodation",
      eyebrow: "SANA · Shelter & accommodation",
      title: "Shelter, temporary accommodation and admissions",
      description: "A careful historical overview of SANA's housing-related support, with no invented shelter admissions or current availability claims.",
      intro: "The verified findings include housing-related help within historical recovery and social reintegration accounts.",
      callout: "No current shelter availability, open admissions or accommodation capacity is claimed on this page.",
      sections: [
        {
          title: "Housing-related support",
          body: [
            "Pages 130–132 include housing-related help among anonymized, high-level examples of individual recovery and social reintegration support.",
          ],
          source: "Source: report pages 130–132",
        },
        {
          title: "Admissions information",
          body: [
            "The supplied verified findings do not provide a shelter admissions total or a current admissions procedure. No admission counts, eligibility rules or opening dates have been invented.",
          ],
        },
        {
          title: "Privacy by design",
          body: [
            "Individual circumstances are reduced to broad categories of support. Names, addresses, phone numbers and identifiable case histories are not published.",
          ],
        },
      ],
    },
    recovery: {
      navLabel: "Recovery & reintegration",
      eyebrow: "SANA · Recovery & social reintegration",
      title: "Recovery, addiction treatment and social reintegration",
      description: "An anonymized historical overview of SANA's recovery and social reintegration examples on report pages 130–132.",
      intro: "The report describes individual recovery and social reintegration outcomes alongside practical support for rebuilding daily life.",
      callout: "Historical examples are anonymized summaries. They do not establish current treatment availability or outcome rates.",
      sections: [
        {
          title: "Individual recovery and reintegration",
          body: [
            "Pages 130–132 describe individual recovery and social reintegration outcomes. This site preserves only the high-level theme and omits all identifying details.",
          ],
          source: "Source: report pages 130–132",
        },
        {
          title: "Practical support described alongside recovery",
          body: ["The historical accounts include several forms of life-rebuilding support:"],
          bullets: ["Marriage-related support", "Marriage loans", "Housing-related help", "Employment-related help"],
          source: "Source: report pages 130–132",
        },
        {
          title: "No clinical or personal details",
          body: [
            "No addiction histories, medical details, names or identifiable narratives are reproduced. No success rate or number of people treated is claimed.",
          ],
        },
      ],
    },
    marriage: {
      navLabel: "Marriage support",
      eyebrow: "SANA · Life rebuilding",
      title: "Marriage support and rebuilding daily life",
      description: "Historical examples of marriage support and marriage loans within SANA's wider recovery and reintegration record.",
      intro: "Marriage-related support appears in the report as one part of broader individual recovery and social reintegration accounts.",
      callout: "These are anonymized historical examples, not a current offer of marriage support or financial assistance.",
      sections: [
        {
          title: "Support within wider reintegration",
          body: [
            "Pages 130–132 describe marriage and marriage loans alongside housing and employment-related help in individual reintegration outcomes.",
          ],
          source: "Source: report pages 130–132",
        },
        {
          title: "No invented totals or case stories",
          body: [
            "The supplied findings do not provide a verified marriage total. No number of couples, loan amounts or identifiable personal stories are published.",
          ],
        },
      ],
    },
    financial: {
      navLabel: "Loans & financial support",
      eyebrow: "SANA · Qarz al-hasaneh",
      title: "Qarz al-hasaneh loans and financial support",
      description: "SANA's documented Qarz al-hasaneh loan programme on report page 90, presented without an unverified aggregate total.",
      intro: "The report contains a Qarz al-hasaneh loan table and also mentions marriage loans within historical reintegration accounts.",
      callout: "No current lending, eligibility, available funds or application process is claimed.",
      sections: [
        {
          title: "Documented loan programme",
          body: [
            "Page 90 contains a Qarz al-hasaneh loan table. The programme is described here without publishing an aggregate because the table could not be independently read and verified for this expansion.",
          ],
          source: "Source: report page 90",
        },
        {
          title: "Marriage loans in historical examples",
          body: [
            "Pages 130–132 mention marriage loans as one form of support within individual recovery and social reintegration accounts.",
          ],
          source: "Source: report pages 130–132",
        },
        {
          title: "No fabricated financial totals",
          body: [
            "No loan count, total value, repayment figure or current lending capacity is stated without a reliably verified source.",
          ],
        },
      ],
    },
    about: {
      navLabel: "About & contact",
      eyebrow: "SANA · Organization & sources",
      title: "About SANA and the report-based record",
      description: "About SANA in Mashhad, its 157-page report, historical impact references, privacy approach and public Instagram contact.",
      intro:
        "SANA is a public-benefit organization in Mashhad, founded and officially active from 1396. Its documented work focuses on supporting unhoused and street-living people.",
      callout: "This website distinguishes historical organizational records from current activity and from Reza's separate personal request.",
      sections: [
        {
          title: "The source report",
          body: [
            `The site uses the 157-page Persian report «${SANA_SOURCE.reportTitle}». Page references are provided so readers can distinguish sourced facts from editorial caution.`,
          ],
        },
        {
          title: "Campaigns and collaborations",
          body: ["Pages 50–55 document campaigns and collaborations during 1394–1398 as historical activities."],
          source: "Source: report pages 50–55 · 1394–1398",
        },
        {
          title: "Report-based impact index",
          body: ["The principal findings used across the service pages are:"],
          bullets: [
            "Food/nutrition table: page 76; six entries across 1395, 1397 and 1398; printed total 16,560",
            "Medical units and MSF cooperation: page 98; coordination/referrals: page 99",
            "Qarz al-hasaneh loan table: page 90; no unverified aggregate",
            "Recovery, reintegration, marriage, housing and employment-related help: pages 130–132",
            "Wednesday food distribution, cooking and services to unhoused women: pages 152–155",
          ],
        },
        {
          title: "Privacy and responsible storytelling",
          body: [
            "Beneficiary names, phone numbers, addresses, medical details and identifiable case histories are excluded. Historical examples are reduced to anonymized, high-level summaries.",
          ],
        },
      ],
    },
  },
  fa: {
    personal: {
      navLabel: "حمایت شخصی",
      eyebrow: "درخواست شخصی · جدا از سنا",
      title: "حمایت داوطلبانه و شخصی از رضا",
      description: "درخواست حمایت شخصی از رضا در مشهد؛ کاملاً جدا از سنا و بدون ادعای خیریه ثبت‌شده.",
      intro:
        "این یک درخواست داوطلبانه و شخصی برای رضا، صاحب یک کافی‌شاپ کوچک در مشهد است که با شرایط دشوار روبه‌روست؛ برای هزینه‌های اولیه زندگی، غذا و ویزیت پزشکی همسرش.",
      callout:
        "این درخواست شخصی است، نه خیریه ثبت‌شده و نه برنامه سازمانی سنا. هیچ ادعای معافیت مالیاتی مطرح نمی‌شود.",
      sections: [
        {
          title: "چرا این درخواست مطرح شده است",
          body: [
            "این درخواست برای کمک داوطلبانه و شخصی به نیازهای فوری و اولیه زندگی است و از تمام خدمات سازمانی مستندسازی‌شده در این وب‌سایت جدا ارائه می‌شود.",
          ],
        },
        {
          title: "جدایی از حمایت سازمانی",
          body: [
            "حمایت از رضا نباید کمک به سنا یا تأمین مالی برنامه‌های غذایی، درمانی، سرپناه، بهبود، ازدواج یا وام سنا تلقی شود.",
          ],
        },
        {
          title: "شفافیت پرداخت",
          body: [
            "هیچ اطلاعات پرداخت یا آدرس کیف پول جدیدی در این صفحه منتشر نشده است. این وب‌سایت پرداخت را پردازش یا تراکنش‌ها را تأیید نمی‌کند. جزئیات پرداخت موجود در این توسعه تغییر نکرده‌اند.",
          ],
        },
      ],
    },
    food: {
      navLabel: "خدمات غذایی",
      eyebrow: "سنا · غذا و تغذیه",
      title: "خدمات غذایی و حمایت تغذیه‌ای",
      description: "سوابق تاریخی غذا و تغذیه سنا؛ شامل شش ورودی صفحه 76 و جمع چاپ‌شده 16,560 با توضیح دقیق.",
      intro:
        "گزارش، برنامه‌های غذا و تغذیه، پخت‌وپز و توزیع غذا در روزهای چهارشنبه را به‌عنوان فعالیت‌های تاریخی در حمایت از افراد بی‌خانمان و ساکن در خیابان مستند می‌کند.",
      callout: "این‌ها فعالیت‌های تاریخی مستند هستند و به معنای فعال بودن خدمات غذایی در زمان حال نیستند.",
      sections: [
        {
          title: "جدول غذا و تغذیه",
          body: [
            `صفحه 76 شامل شش ورودی برنامه غذا/تغذیه در سال‌های ${SANA_SOURCE.foodYears.join("، ")} است. جمع چاپ‌شده در جدول ${SANA_SOURCE.foodPrintedTotal.toLocaleString("en-US")} است.`,
          ],
          source: "منبع: صفحه 76 گزارش",
        },
        {
          title: "تفسیر دقیق جمع چاپ‌شده",
          body: [
            "یافته‌های ارائه‌شده مشخص نمی‌کنند که عدد 16,560 نشان‌دهنده افراد یکتاست. بنابراین این عدد فقط به‌عنوان جمع چاپ‌شده جدول غذا/تغذیه و با حفظ تاریخ‌های تاریخی بازگو می‌شود.",
          ],
        },
        {
          title: "حمایت غذایی چهارشنبه‌ها",
          body: ["گزارش، توزیع غذا در روزهای چهارشنبه، پخت‌وپز و ارائه خدمات به زنان بی‌خانمان را مستند می‌کند."],
          source: "منبع: صفحات 152–155 گزارش",
        },
      ],
    },
    medical: {
      navLabel: "درمان و سلامت",
      eyebrow: "سنا · درمان و سلامت",
      title: "خدمات درمانی و بهداشتی",
      description: "سوابق مستند درمان، دندان‌پزشکی، بهداشت محیط، همکاری با پزشکان بدون مرز و ارجاع پزشکی در سنا.",
      intro: "صفحات 98 و 99 گزارش، واحدهای خدمات درمانی و هماهنگی یا ارجاع پزشکی را در سوابق تاریخی شرح می‌دهند.",
      callout: "هیچ آماری از بیماران، ظرفیت درمانی فعلی یا همکاری امروز مطرح نمی‌شود.",
      sections: [
        {
          title: "واحدهای خدمات درمانی در گزارش",
          body: ["صفحه 98 این حوزه‌ها را فهرست می‌کند:"],
          bullets: ["درمانگاه و مراقبت پزشکی", "دندان‌پزشکی", "بهداشت محیط", "همکاری با پزشکان بدون مرز (MSF)"],
          source: "منبع: صفحه 98 گزارش",
        },
        {
          title: "هماهنگی و ارجاع",
          body: ["صفحه 99، هماهنگی و ارجاع پزشکی را بخشی از روند حمایت مستندشده شرح می‌دهد."],
          source: "منبع: صفحه 99 گزارش",
        },
        {
          title: "روایتی محدود و تاریخی",
          body: [
            "اشاره به پزشکان بدون مرز فقط به سبب حضور آن در یافته‌های تأییدشده گزارش است و به‌عنوان همکاری یا تأیید فعلی معرفی نمی‌شود.",
          ],
        },
      ],
    },
    shelter: {
      navLabel: "سرپناه و اسکان",
      eyebrow: "سنا · سرپناه و اسکان",
      title: "سرپناه، اسکان موقت و پذیرش",
      description: "مرور تاریخی و دقیق حمایت‌های مرتبط با مسکن در سنا؛ بدون آمار ساختگی پذیرش یا ادعای ظرفیت فعلی.",
      intro: "یافته‌های تأییدشده، کمک مرتبط با مسکن را در روایت‌های تاریخی بهبود و بازگشت اجتماعی شامل می‌شوند.",
      callout: "این صفحه هیچ ادعایی درباره ظرفیت فعلی سرپناه، پذیرش باز یا امکان اسکان امروز ندارد.",
      sections: [
        {
          title: "حمایت مرتبط با مسکن",
          body: [
            "صفحات 130–132، کمک مرتبط با مسکن را در میان نمونه‌های کلی و ناشناس از حمایت فردی برای بهبود و بازگشت اجتماعی شامل می‌شوند.",
          ],
          source: "منبع: صفحات 130–132 گزارش",
        },
        {
          title: "اطلاعات پذیرش",
          body: [
            "یافته‌های تأییدشده ارائه‌شده، آمار پذیرش سرپناه یا روند پذیرش فعلی را مشخص نمی‌کنند. هیچ تعداد پذیرش، معیار واجد شرایط بودن یا تاریخ شروعی ساخته نشده است.",
          ],
        },
        {
          title: "حریم خصوصی از بنیان",
          body: [
            "شرایط فردی فقط به دسته‌های کلی حمایت خلاصه می‌شود. نام، نشانی، شماره تلفن و شرح‌حال قابل‌شناسایی منتشر نمی‌شود.",
          ],
        },
      ],
    },
    recovery: {
      navLabel: "بهبود و بازگشت اجتماعی",
      eyebrow: "سنا · بهبود و بازگشت اجتماعی",
      title: "بهبود، درمان اعتیاد و بازگشت اجتماعی",
      description: "مرور ناشناس و تاریخی نمونه‌های بهبود و بازگشت اجتماعی در صفحات 130–132 گزارش سنا.",
      intro: "گزارش، پیامدهای فردی بهبود و بازگشت اجتماعی را در کنار حمایت‌های عملی برای بازسازی زندگی شرح می‌دهد.",
      callout: "نمونه‌های تاریخی، خلاصه‌هایی ناشناس هستند و دسترسی فعلی به درمان یا نرخ نتیجه را اثبات نمی‌کنند.",
      sections: [
        {
          title: "بهبود فردی و بازگشت اجتماعی",
          body: [
            "صفحات 130–132، پیامدهای فردی بهبود و بازگشت اجتماعی را شرح می‌دهند. این وب‌سایت فقط موضوع کلی را حفظ می‌کند و همه جزئیات قابل‌شناسایی را حذف می‌کند.",
          ],
          source: "منبع: صفحات 130–132 گزارش",
        },
        {
          title: "حمایت عملی در کنار بهبود",
          body: ["روایت‌های تاریخی چند شکل از حمایت برای بازسازی زندگی را شامل می‌شوند:"],
          bullets: ["حمایت مرتبط با ازدواج", "وام ازدواج", "کمک مرتبط با مسکن", "کمک مرتبط با اشتغال"],
          source: "منبع: صفحات 130–132 گزارش",
        },
        {
          title: "بدون جزئیات بالینی یا شخصی",
          body: [
            "هیچ سابقه اعتیاد، جزئیات پزشکی، نام یا روایت قابل‌شناسایی بازنشر نمی‌شود و هیچ نرخ موفقیت یا تعداد افراد تحت درمان ادعا نمی‌شود.",
          ],
        },
      ],
    },
    marriage: {
      navLabel: "حمایت از ازدواج",
      eyebrow: "سنا · بازسازی زندگی",
      title: "حمایت از ازدواج و بازسازی زندگی",
      description: "نمونه‌های تاریخی حمایت از ازدواج و وام ازدواج در سوابق کلی‌تر بهبود و بازگشت اجتماعی سنا.",
      intro: "حمایت مرتبط با ازدواج در گزارش، بخشی از روایت‌های کلی‌تر بهبود فردی و بازگشت اجتماعی است.",
      callout: "این‌ها نمونه‌های تاریخی ناشناس هستند، نه پیشنهاد فعلی حمایت از ازدواج یا کمک مالی.",
      sections: [
        {
          title: "حمایت در مسیر بازگشت اجتماعی",
          body: [
            "صفحات 130–132، ازدواج و وام ازدواج را در کنار کمک مرتبط با مسکن و اشتغال در پیامدهای بازگشت اجتماعی افراد شرح می‌دهند.",
          ],
          source: "منبع: صفحات 130–132 گزارش",
        },
        {
          title: "بدون آمار یا داستان ساختگی",
          body: [
            "یافته‌های ارائه‌شده، آمار تأییدشده‌ای از ازدواج‌ها ارائه نمی‌کنند. هیچ تعداد زوج، مبلغ وام یا داستان شخصی قابل‌شناسایی منتشر نمی‌شود.",
          ],
        },
      ],
    },
    financial: {
      navLabel: "وام و حمایت مالی",
      eyebrow: "سنا · قرض‌الحسنه",
      title: "وام قرض‌الحسنه و حمایت مالی",
      description: "برنامه مستند وام قرض‌الحسنه در صفحه 90 گزارش سنا؛ بدون جمع کل تأییدنشده.",
      intro: "گزارش شامل جدول وام قرض‌الحسنه است و وام ازدواج را نیز در روایت‌های تاریخی بازگشت اجتماعی ذکر می‌کند.",
      callout: "هیچ ادعایی درباره وام‌دهی فعلی، واجد شرایط بودن، موجودی یا روند درخواست مطرح نمی‌شود.",
      sections: [
        {
          title: "برنامه وام مستند",
          body: [
            "صفحه 90 شامل جدول وام قرض‌الحسنه است. از آنجا که جدول برای این توسعه به‌طور مستقل خوانده و تأیید نشده، برنامه بدون انتشار جمع کل شرح داده می‌شود.",
          ],
          source: "منبع: صفحه 90 گزارش",
        },
        {
          title: "وام ازدواج در نمونه‌های تاریخی",
          body: ["صفحات 130–132، وام ازدواج را یکی از اشکال حمایت در روایت‌های بهبود فردی و بازگشت اجتماعی ذکر می‌کنند."],
          source: "منبع: صفحات 130–132 گزارش",
        },
        {
          title: "بدون آمار مالی ساختگی",
          body: ["هیچ تعداد وام، ارزش کل، رقم بازپرداخت یا ظرفیت وام‌دهی فعلی بدون منبع قابل‌اتکا و تأییدشده بیان نمی‌شود."],
        },
      ],
    },
    about: {
      navLabel: "درباره و تماس",
      eyebrow: "سنا · جمعیت و منابع",
      title: "درباره سنا و سوابق مستند گزارش",
      description: "درباره سنا در مشهد، گزارش 157 صفحه‌ای، منابع آمار تاریخی، حریم خصوصی و تماس اینستاگرام.",
      intro:
        "جمعیت مردمی سنا یک سازمان منفعت‌عمومی در مشهد است که تأسیس و فعالیت رسمی آن از سال 1396 آغاز شده است. فعالیت مستندش بر حمایت از افراد بی‌خانمان و ساکن در خیابان متمرکز بوده است.",
      callout: "این وب‌سایت سوابق تاریخی سازمانی را از فعالیت فعلی و از درخواست شخصی رضا جدا می‌کند.",
      sections: [
        {
          title: "گزارش منبع",
          body: [
            `این سایت از گزارش فارسی 157 صفحه‌ای «${SANA_SOURCE.reportTitle}» استفاده می‌کند. ارجاع به صفحات کمک می‌کند خواننده حقایق مستند را از احتیاط تحریریه تشخیص دهد.`,
          ],
        },
        {
          title: "پویش‌ها و همکاری‌ها",
          body: ["صفحات 50–55، پویش‌ها و همکاری‌های سال‌های 1394–1398 را به‌عنوان فعالیت‌های تاریخی مستند می‌کنند."],
          source: "منبع: صفحات 50–55 گزارش · 1394–1398",
        },
        {
          title: "فهرست آمار و سوابق گزارش",
          body: ["یافته‌های اصلی استفاده‌شده در صفحه‌های خدمات عبارت‌اند از:"],
          bullets: [
            "جدول غذا/تغذیه: صفحه 76؛ شش ورودی در سال‌های 1395، 1397 و 1398؛ جمع چاپ‌شده 16,560",
            "واحدهای درمانی و همکاری با پزشکان بدون مرز: صفحه 98؛ هماهنگی/ارجاع: صفحه 99",
            "جدول وام قرض‌الحسنه: صفحه 90؛ بدون جمع کل تأییدنشده",
            "بهبود، بازگشت اجتماعی، ازدواج، مسکن و کمک مرتبط با اشتغال: صفحات 130–132",
            "توزیع غذای چهارشنبه، پخت‌وپز و خدمات به زنان بی‌خانمان: صفحات 152–155",
          ],
        },
        {
          title: "حریم خصوصی و روایت مسئولانه",
          body: [
            "نام، شماره تلفن، نشانی، جزئیات پزشکی و شرح‌حال قابل‌شناسایی مددجویان حذف شده‌اند. نمونه‌های تاریخی فقط به خلاصه‌های کلی و ناشناس تبدیل شده‌اند.",
          ],
        },
      ],
    },
  },
};

export function createPageHead(page: PageKey) {
  const content = PAGES.en[page];
  const title = `${content.title} | From the Streets, With Hope`;
  const url = `https://many-paths-one-help.lovable.app${PAGE_PATHS[page]}`;
  return {
    meta: [
      { title },
      { name: "description", content: content.description },
      { property: "og:title", content: title },
      { property: "og:description", content: content.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
