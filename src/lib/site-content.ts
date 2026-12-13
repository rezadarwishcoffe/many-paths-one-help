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
  gallery: "/media-report",
  legal: "/legal-support",
  research: "/research-learning",
  casework: "/casework-family-support",
  culture: "/culture-employment",
} as const;

export type PageKey = keyof typeof PAGE_PATHS;
export type ServiceKey = Exclude<PageKey, "personal" | "about" | "gallery">;
export const SERVICE_KEYS: ServiceKey[] = ["food", "medical", "shelter", "recovery", "marriage", "financial", "legal", "research", "casework", "culture"];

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
    gallery: "Media & report",
    period: SANA_SOURCE.reportPeriod.en,
    trust: "This site presents historical SANA reporting, not a claim of current services, endorsement, or charity registration for this website. The personal request is independent: personal funds are not SANA funds.",
    archivePending: "Approved archival images have not yet been imported. No beneficiary photograph is displayed.",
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
    contactText: "Use the website’s public Instagram contact for questions or support interest. This is not a confirmed SANA admissions or medical referral channel.",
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
    gallery: "رسانه و گزارش",
    period: SANA_SOURCE.reportPeriod.fa,
    trust: "این سایت سوابق تاریخی سنا را ارائه می‌کند؛ نه ادعای خدمات فعلی، تأیید رسمی یا ثبت خیریه برای این وب‌سایت. درخواست شخصی مستقل است و وجوه شخصی، وجوه سنا نیستند.",
    archivePending: "تصاویر آرشیوی تأییدشده هنوز وارد سایت نشده‌اند. هیچ تصویر مددجویی نمایش داده نمی‌شود.",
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
    contactText: "برای پرسش یا اعلام علاقه به حمایت، از اینستاگرام عمومی وب‌سایت استفاده کنید. این حساب به‌عنوان کانال رسمی پذیرش یا ارجاع پزشکی سنا تأیید نشده است.",
    contactCta: "مشاهده اینستاگرام",
    footerNote:
      "سوابق سازمانی سنا از درخواست حمایت شخصی جداست. فعالیت‌های تاریخی به‌عنوان خدمات فعلی معرفی نمی‌شوند.",
    footerPrivacy: "بدون تحلیل‌گر شخص ثالث یا کوکی تبلیغاتی.",
  },
} as const;

export const HOME_COPY = {
  en: {
    eyebrow: "SANA · Mashhad",
    title: "From the Streets, With Hope",
    intro:
      "Explore the community services and historical record of جمعیت مردمی سنا, a public-benefit organization in Mashhad founded and officially active from 1396, with documented work focused on unhoused and street-living people.",
    scope:
      "Service pages describe historical activities in the 157-page Sana biennial report, Winter 1398 (Solar Hijri). They are not claims of current availability, capacity or impact.",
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
    title: "از خیابان‌ها، با امید",
    intro:
      "با خدمات اجتماعی و تاریخچه مستند جمعیت مردمی سنا آشنا شوید؛ سازمانی منفعت‌عمومی در مشهد که تأسیس و فعالیت رسمی آن از سال 1396 آغاز شده و فعالیت مستندش بر حمایت از افراد بی‌خانمان و ساکن در خیابان متمرکز بوده است.",
    scope:
      "صفحه‌های خدمات، فعالیت‌های تاریخی گزارش دو سالانه 157 صفحه‌ای سنا، زمستان 1398 هجری شمسی، را شرح می‌دهند و ادعایی درباره دسترسی، ظرفیت یا تأثیر فعلی ندارند.",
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
            "International supporters can contribute directly in USDT without creating an account or sharing a phone number. Choose exactly one matching network: TRON (TRC20) — TUFJnXeR6KfN2FWGpsQYYhvm1H8JXN1UyF; or BNB Smart Chain (BEP20) — 0x60dBeD7257Ae5848A33e548075A8D5269724aEf5. Send USDT only; never send tokens on a different network to these addresses. You may support Reza's personal needs or help purchase essential supplies for people experiencing homelessness. After transferring, share the transaction hash or receipt and state which purpose you intended through the site's contact channel so the transfer can be recorded correctly. The website does not currently process card payments or automatically verify blockchain transfers.",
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
        "The Winter 1398 report documents food and nutrition programmes, weekly Wednesday food preparation and distribution as historical activities supporting unhoused and street-living people.",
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
            "The report documents weekly Wednesday food preparation and distribution, cooking activities and services to unhoused women. This is a historical schedule, not a current service announcement.",
          ],
          source: "Source: report pages 152–155",
        },
      ],
    },
    medical: {
      navLabel: "Medical coordination",
      eyebrow: "SANA · Medical & health",
      title: "Medical services and treatment coordination",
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
          title: "Medical coordination committee",
          body: ["The historical medical coordination committee supported hospital transfer and admission, medicine assistance and treatment coordination. Page 99 documents coordination and referrals. No patient counts or medical outcomes are inferred."],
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
      navLabel: "Shelter & hostel admission",
      eyebrow: "SANA · Shelter & accommodation",
      title: "Shelter and hostel admissions",
      description: "Winter 1398 historical record: four hostels established in 1398 and 7,560 person-services over two months—not unique beneficiaries.",
      intro: "The Winter 1398 report documents four hostels established in 1398, alongside housing-related help in historical recovery and reintegration accounts.",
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
          title: "Four hostels · a two-month service record",
          body: [
            `The report records ${SANA_SOURCE.hostels.count} hostels established in ${SANA_SOURCE.hostels.establishedYear}, with ${SANA_SOURCE.hostels.total.toLocaleString("en-US")} person-services over ${SANA_SOURCE.hostels.durationMonths} months.`,
            "Person-services is the reported service unit, not a count of unique people or admissions. Repeat services may relate to the same person. The exact two months and source page have not been supplied and are not inferred.",
          ],
          source: "Source: Winter 1398 biennial report · user-supplied verified finding; page reference pending",
        },
        {
          title: "Admissions today",
          body: ["No current admissions procedure, eligibility, availability or referral channel has been verified. The public Instagram contact is for website questions, not a confirmed hostel admissions service."],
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
      title: "Recovery, rehabilitation and social reintegration",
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
          title: "12-step rehabilitation · verification pending",
          body: ["The 12-step topic is included for source review. A legible report excerpt and page reference have not been supplied, so no specific 12-step programme, method, participation count or outcome is claimed."],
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
      navLabel: "Marriage & family support",
      eyebrow: "SANA · Life rebuilding",
      title: "Marriage, family support and life rebuilding",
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
      navLabel: "Loan fund & employment",
      eyebrow: "SANA · Qarz al-hasaneh",
      title: "Qarz al-Hasanah loan fund and employment",
      description: "SANA's documented Qarz al-hasaneh loan programme on report page 90, presented without an unverified aggregate total.",
      intro: "The report documents a Qarz al-Hasanah fund and loan table, alongside marriage loans and employment-related help in historical reintegration accounts.",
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
          title: "Employment and life rebuilding",
          body: [
            "Pages 130–132 describe employment-related help and marriage loans within historical recovery and social reintegration accounts. No job placement count, income outcome or current employment offer is stated.",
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
    gallery: {
      navLabel: "Media & report gallery",
      eyebrow: "SANA · Source archive",
      title: "Media and report gallery",
      description: "A privacy-conscious index of the Winter 1398 Sana report; approved images and the source PDF are not yet imported.",
      intro: "Explore the source index for the historical record. This gallery does not reproduce beneficiary photographs or identifying case histories.",
      callout: "The PDF and approved archival images have not yet been imported. These are source references, not scans, photographs or download links.",
      sections: [
        {
          title: "Biennial report · Winter 1398",
          body: [`«${SANA_SOURCE.reportTitle}» · ${SANA_SOURCE.reportPages} pages · Persian · Solar Hijri calendar. The source file is not available here; no download is offered until the actual file is imported and reviewed for privacy.`],
        },
        {
          title: "Food and Wednesday preparation",
          body: ["Page 76: food/nutrition table. Pages 152–155: Wednesday food preparation, distribution and services. Approved non-identifying images are pending; no report page image is currently displayed."],
          source: "Report references: 76 · 152–155",
        },
        {
          title: "Medical services and loan fund",
          body: ["Pages 98–99: medical units and coordination. Page 90: Qarz al-Hasanah loan table. No table scan or financial aggregate has been imported or independently verified here."],
          source: "Report references: 90 · 98–99",
        },
        {
          title: "Shelter and life rebuilding",
          body: ["Pages 130–132: high-level recovery, marriage, housing and employment support. The four-hostel finding is supplied separately; its exact page reference is pending. Identifying case histories will not be reproduced."],
          source: "Report references: 130–132 · hostel page pending",
        },
        {
          title: "Responsible archival media",
          body: ["The existing identifiable photograph remains excluded from public display. Only approved, non-identifying media with accurate historical captions may be added. No replacement photograph or fabricated report image has been generated."],
        },
      ],
    },
    legal: {
      navLabel: "Legal support",
      eyebrow: "SANA · Legal and judicial support",
      title: "Legal guidance and access to justice",
      description: "Historical record of SANA's legal and judicial support committee, report pages 118–122.",
      intro: "The report describes a committee focused on legal and judicial issues affecting people facing homelessness and social exclusion.",
      callout: "This is a historical record, not a current legal-aid service or a source of legal advice.",
      sections: [
        { title: "A bridge to legal support", body: ["The committee's documented role was to help people understand legal obstacles, connect with relevant expertise and follow up on matters that could prevent a safe return to community life."], source: "Source: report pages 118–122" },
        { title: "Coordination and follow-up", body: ["The report records coordination around individual cases and communication with relevant institutions. This page summarizes the purpose of that work without publishing names, case numbers or identifiable histories."], source: "Source: report pages 119–122" },
        { title: "Why access matters", body: ["A legal problem can become another barrier to housing, work or family connection. Clear information and respectful referral can help people understand their options and make informed decisions. This is editorial context, not a claim about a present-day programme."] }
      ],
    },
    research: {
      navLabel: "Research & learning",
      eyebrow: "SANA · Studies and research",
      title: "Research, learning and understanding social exclusion",
      description: "Historical overview of SANA's research and study committee, report pages 123–125.",
      intro: "The report includes a research committee and studies intended to better understand homelessness, addiction and social exclusion.",
      callout: "Research topics are presented as historical work. No unpublished findings, sample sizes or causal conclusions are invented.",
      sections: [
        { title: "Learning before designing support", body: ["The report's research section reflects an important principle: services are stronger when they are informed by careful observation, listening and study rather than assumptions about people experiencing homelessness."], source: "Source: report pages 123–125" },
        { title: "Topics documented", body: ["The contents include study of social exclusion and research concerning suicide among people experiencing homelessness. These are sensitive subjects; this site does not reproduce identifiable material or imply a finding beyond what the report's contents establish."], source: "Source: report pages 123–125" },
        { title: "A respectful approach", body: ["People are not research objects or labels. Ethical work begins with dignity, privacy, informed consent and the recognition that social conditions, health, relationships and access to services can interact in complex ways."] }
      ],
    },
    casework: {
      navLabel: "Casework & family support",
      eyebrow: "SANA · Social work and family support",
      title: "Casework, practical support and family connection",
      description: "Historical overview of SANA's casework committee and family support activities, report pages 126–135.",
      intro: "The report describes casework as a way to understand a person's needs and coordinate practical support, while also recording examples of assistance to families.",
      callout: "The examples are historical. Personal records, names, medical details and identifiable case histories are intentionally excluded.",
      sections: [
        { title: "Start with the person's circumstances", body: ["The casework section describes listening, assessment and follow-up. Support may involve several connected needs rather than one isolated problem: health, accommodation, family contact, documents, transport or access to other services."], source: "Source: report pages 126–133" },
        { title: "Keeping family ties in view", body: ["The report includes examples of helping people reconnect with their home towns and families, including practical arrangements for travel. Such support is meaningful when it respects the person's wishes and safety."], source: "Source: report pages 129–132" },
        { title: "Support for families", body: ["A table on page 134 records forms of family assistance at different occasions, including school supplies, clothing and food parcels. These are historical entries; the site does not present them as current distributions or claim a present-day beneficiary total."], source: "Source: report page 134" },
        { title: "Privacy comes first", body: ["The source report contains sensitive case material. This public page keeps only broad themes and does not publish names, contact details, medical information or individual case files."] }
      ],
    },
    culture: {
      navLabel: "Culture, sport & employment",
      eyebrow: "SANA · Participation and livelihood",
      title: "Culture, sport, skills and pathways to work",
      description: "Historical overview of SANA's cultural, sports and employment activities, report pages 140–142.",
      intro: "The report includes cultural and sports activities alongside employment-related initiatives and participation in craft exhibitions.",
      callout: "These pages describe historical activities, not current job vacancies, training enrolment or guaranteed employment.",
      sections: [
        { title: "Belonging through culture and sport", body: ["The cultural and sports committee appears in the report as part of the wider effort to create connection, routine and participation. Shared activities can help people be seen as neighbours and participants, not only through the difficulties they face."], source: "Source: report page 140" },
        { title: "Skills and work opportunities", body: ["The employment section refers to participation in handicraft exhibitions and outlines ideas such as workshop space and creating sustainable work. The report's headings are preserved without inventing a number of jobs created or a measured income result."], source: "Source: report page 142" },
        { title: "A route toward independence", body: ["Work is more than income: it can support confidence, routine, social connection and a sense of contribution. Effective pathways need realistic skills support, safe conditions and opportunities that match each person's circumstances."] }
      ],
    },
    legal: {
      navLabel: "حمایت حقوقی",
      eyebrow: "سنا · حمایت حقوقی و قضایی",
      title: "راهنمایی حقوقی و دسترسی به عدالت",
      description: "سوابق تاریخی کمیته حمایت‌های حقوقی و قضایی سنا در صفحات ۱۱۸ تا ۱۲۲ گزارش.",
      intro: "گزارش از کمیته‌ای می‌گوید که بر مسائل حقوقی و قضایی افراد درگیر بی‌سرپناهی و طرد اجتماعی تمرکز داشت.",
      callout: "این صفحه فقط روایت تاریخی است؛ نه خدمات حقوقی فعال امروز و نه مشاوره حقوقی.",
      sections: [
        { title: "پیوند با حمایت حقوقی", body: ["نقش ثبت‌شده این کمیته، کمک به شناخت موانع حقوقی، ارتباط با افراد دارای تخصص مرتبط و پیگیری مسائلی بود که می‌توانست مانع بازگشت امن فرد به زندگی اجتماعی شود."], source: "منبع: صفحات ۱۱۸ تا ۱۲۲ گزارش" },
        { title: "هماهنگی و پیگیری", body: ["گزارش از هماهنگی درباره پرونده‌های مددجویان و ارتباط با نهادهای مرتبط یاد می‌کند. این صفحه هدف کلی آن فعالیت‌ها را بازگو می‌کند، بی‌آنکه نام، شماره پرونده یا شرح‌حال قابل‌شناسایی منتشر کند."], source: "منبع: صفحات ۱۱۹ تا ۱۲۲ گزارش" },
        { title: "اهمیت دسترسی", body: ["یک مسئله حقوقی می‌تواند به مانعی دیگر برای مسکن، کار یا پیوند خانوادگی تبدیل شود. اطلاعات روشن و ارجاع محترمانه به افراد کمک می‌کند گزینه‌های خود را بشناسند و آگاهانه تصمیم بگیرند. این توضیح تحلیلی است، نه ادعای اجرای برنامه‌ای در زمان حاضر."] }
      ],
    },
    research: {
      navLabel: "مطالعات و پژوهش",
      eyebrow: "سنا · مطالعات و پژوهش",
      title: "پژوهش، یادگیری و شناخت طرد اجتماعی",
      description: "مرور تاریخی کمیته مطالعات و پژوهش سنا بر اساس صفحات ۱۲۳ تا ۱۲۵ گزارش.",
      intro: "گزارش از کمیته پژوهش و مطالعاتی برای شناخت بهتر بی‌خانمانی، اعتیاد و طرد اجتماعی نام می‌برد.",
      callout: "موضوعات پژوهشی به‌عنوان فعالیت تاریخی معرفی می‌شوند؛ یافته منتشرنشده، حجم نمونه یا نتیجه علّی ساخته نمی‌شود.",
      sections: [
        { title: "شناخت پیش از طراحی حمایت", body: ["بخش پژوهش گزارش یادآور یک اصل مهم است: خدمات زمانی استوارترند که بر مشاهده دقیق، شنیدن و مطالعه تکیه کنند، نه بر پیش‌داوری درباره افراد بی‌سرپناه."], source: "منبع: صفحات ۱۲۳ تا ۱۲۵ گزارش" },
        { title: "موضوعات ثبت‌شده", body: ["فهرست مطالب به مطالعه طرد اجتماعی و پژوهش درباره خودکشی در میان افراد کارتن‌خواب اشاره می‌کند. این موضوع‌ها حساس‌اند؛ این وب‌سایت محتوای قابل‌شناسایی یا نتیجه‌ای فراتر از آنچه عنوان‌های گزارش نشان می‌دهند بازنشر نمی‌کند."], source: "منبع: صفحات ۱۲۳ تا ۱۲۵ گزارش" },
        { title: "رویکردی همراه با احترام", body: ["انسان‌ها موضوع آزمایش یا برچسب نیستند. کار اخلاقی با کرامت، حریم خصوصی، رضایت آگاهانه و پذیرش پیچیدگی پیوند میان شرایط اجتماعی، سلامت، روابط و دسترسی به خدمات آغاز می‌شود."] }
      ],
    },
    casework: {
      navLabel: "مددکاری و حمایت خانواده",
      eyebrow: "سنا · مددکاری و حمایت خانواده",
      title: "مددکاری، حمایت عملی و پیوند خانوادگی",
      description: "مرور تاریخی کمیته مددکاری و حمایت از خانواده در صفحات ۱۲۶ تا ۱۳۵ گزارش سنا.",
      intro: "گزارش، مددکاری را راهی برای شناخت نیازهای فرد و هماهنگ‌کردن حمایت‌های عملی می‌داند و نمونه‌هایی از کمک به خانواده‌ها را نیز ثبت کرده است.",
      callout: "نمونه‌ها تاریخی‌اند. پرونده‌ها، نام‌ها، جزئیات پزشکی و شرح‌حال‌های قابل‌شناسایی منتشر نمی‌شوند.",
      sections: [
        { title: "آغاز از شرایط واقعی هر فرد", body: ["بخش مددکاری از شنیدن، ارزیابی و پیگیری نیازها می‌گوید. نیازهای حمایتی معمولاً جدا از هم نیستند و ممکن است سلامت، سرپناه، ارتباط خانوادگی، مدارک، رفت‌وآمد یا دسترسی به خدمات دیگر را دربرگیرند."], source: "منبع: صفحات ۱۲۶ تا ۱۳۳ گزارش" },
        { title: "حفظ پیوندهای خانوادگی", body: ["گزارش نمونه‌هایی از کمک به بازگشت افراد به زادگاه و نزد خانواده، از جمله هماهنگی‌های عملی سفر، را دربر دارد. چنین حمایتی زمانی ارزشمند است که خواست و امنیت خود فرد در آن رعایت شود."], source: "منبع: صفحات ۱۲۹ تا ۱۳۲ گزارش" },
        { title: "حمایت از خانواده‌ها", body: ["جدول صفحه ۱۳۴ شکل‌هایی از حمایت مناسبتی از خانواده‌ها را ثبت کرده است؛ از جمله لوازم مدرسه، پوشاک و بسته‌های غذایی. این موارد تاریخی‌اند و به‌عنوان توزیع فعلی یا آمار امروز معرفی نمی‌شوند."], source: "منبع: صفحه ۱۳۴ گزارش" },
        { title: "حریم خصوصی در اولویت است", body: ["گزارش منبع شامل اطلاعات حساس پرونده‌هاست. این صفحه فقط موضوعات کلی را نگه می‌دارد و نام، اطلاعات تماس، جزئیات پزشکی یا پرونده فردی را منتشر نمی‌کند."] }
      ],
    },
    culture: {
      navLabel: "فرهنگ، ورزش و اشتغال",
      eyebrow: "سنا · مشارکت و معیشت",
      title: "فرهنگ، ورزش، مهارت و مسیرهای اشتغال",
      description: "مرور تاریخی فعالیت‌های فرهنگی، ورزشی و اشتغال سنا بر اساس صفحات ۱۴۰ تا ۱۴۲ گزارش.",
      intro: "گزارش در کنار فعالیت‌های فرهنگی و ورزشی، از برنامه‌های مرتبط با اشتغال و حضور در نمایشگاه‌های صنایع دستی نام می‌برد.",
      callout: "این صفحه درباره فعالیت‌های تاریخی است؛ نه آگهی استخدام، ثبت‌نام آموزشی یا تضمین اشتغال فعلی.",
      sections: [
        { title: "تعلق اجتماعی از مسیر فرهنگ و ورزش", body: ["کمیته فرهنگی و ورزشی در گزارش بخشی از تلاش گسترده‌تر برای ایجاد ارتباط، نظم روزمره و مشارکت اجتماعی است. فعالیت مشترک می‌تواند به افراد فرصت دهد نه فقط از دریچه دشواری‌های زندگی، بلکه به‌عنوان عضو جامعه دیده شوند."], source: "منبع: صفحه ۱۴۰ گزارش" },
        { title: "مهارت و فرصت کار", body: ["بخش اشتغال به حضور در نمایشگاه‌های صنایع دستی اشاره می‌کند و موضوعاتی مانند فضای کارگاهی و ایجاد اشتغال پایدار را مطرح می‌سازد. عنوان‌های گزارش حفظ شده‌اند، اما تعداد شغل یا نتیجه درآمدیِ تأییدنشده ساخته نمی‌شود."], source: "منبع: صفحه ۱۴۲ گزارش" },
        { title: "راهی به‌سوی استقلال", body: ["کار فقط درآمد نیست؛ می‌تواند اعتمادبه‌نفس، نظم، ارتباط اجتماعی و حس مشارکت را تقویت کند. مسیر اشتغال مؤثر به آموزش واقع‌بینانه، شرایط امن و فرصت متناسب با وضعیت هر فرد نیاز دارد."] }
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
            `The source is the Sana biennial report, Winter 1398 (Solar Hijri), a 157-page Persian report «${SANA_SOURCE.reportTitle}». Page references are provided so readers can distinguish sourced facts from editorial caution.`,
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
            "Hostels: four established in 1398; 7,560 person-services over two months, not unique beneficiaries; page reference pending",
            "Medical units and MSF cooperation: page 98; coordination/referrals: page 99",
            "Qarz al-hasaneh loan table: page 90; no unverified aggregate",
            "Recovery, reintegration, marriage, housing and employment-related help: pages 130–132",
            "Wednesday food distribution, cooking and services to unhoused women: pages 152–155",
          ],
        },
        {
          title: "Source access and website status",
          body: ["The report file is not available in this project for independent page-by-page inspection. This record uses the user's verified findings and identifies missing references. No current charity registration, tax deductibility, organizational endorsement or organizational donation collection is claimed for this website."],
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
            "حامیان خارج از ایران می‌توانند بدون ساخت حساب و بدون ارائه شماره تلفن، مستقیماً تتر ارسال کنند. فقط یکی از دو شبکه منطبق را انتخاب کنید: ترون (TRC20) — TUFJnXeR6KfN2FWGpsQYYhvm1H8JXN1UyF؛ یا بایننس اسمارت چین (BEP20) — 0x60dBeD7257Ae5848A33e548075A8D5269724aEf5. فقط USDT بفرستید و هرگز توکن را از شبکه‌ای غیر از شبکه مشخص‌شده به این آدرس‌ها ارسال نکنید. کمک شما می‌تواند برای نیازهای شخصی رضا یا تهیه اقلام ضروری برای افراد بی‌سرپناه باشد. پس از انتقال، هش تراکنش یا رسید و هدف کمک را از راه ارتباطی سایت ارسال کنید تا درست ثبت شود. وب‌سایت در حال حاضر پرداخت کارتی انجام نمی‌دهد و تراکنش‌های بلاک‌چین را به‌طور خودکار تأیید نمی‌کند.",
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
        "گزارش زمستان 1398، برنامه‌های غذا و تغذیه و آماده‌سازی و توزیع هفتگی غذا در روزهای چهارشنبه را به‌عنوان فعالیت‌های تاریخی در حمایت از افراد بی‌خانمان و ساکن در خیابان مستند می‌کند.",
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
          body: ["گزارش، آماده‌سازی و توزیع هفتگی غذا در چهارشنبه‌ها، پخت‌وپز و خدمات به زنان بی‌خانمان را مستند می‌کند. این برنامه تاریخی است، نه اعلام خدمات فعلی."],
          source: "منبع: صفحات 152–155 گزارش",
        },
      ],
    },
    medical: {
      navLabel: "هماهنگی درمان",
      eyebrow: "سنا · درمان و سلامت",
      title: "خدمات پزشکی و هماهنگی درمان",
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
          title: "کمیته هماهنگی پزشکی",
          body: ["کمیته هماهنگی پزشکی در سوابق تاریخی، انتقال و پذیرش بیمارستانی و حمایت دارویی و هماهنگی درمان را پیگیری می‌کرد. صفحه 99 هماهنگی و ارجاع را شرح می‌دهد. هیچ تعداد بیمار یا نتیجه پزشکی از این اطلاعات استنباط نمی‌شود."],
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
      navLabel: "سرپناه و پذیرش خوابگاه",
      eyebrow: "سنا · سرپناه و اسکان",
      title: "سرپناه و پذیرش خوابگاه",
      description: "سوابق زمستان 1398: چهار خوابگاه تأسیس‌شده در 1398 و 7,560 نفر-خدمت طی دو ماه؛ نه تعداد افراد یکتا.",
      intro: "گزارش زمستان 1398، تأسیس چهار خوابگاه در سال 1398 را در کنار حمایت مرتبط با مسکن در سوابق تاریخی بهبود و بازگشت اجتماعی مستند می‌کند.",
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
          title: "چهار خوابگاه · سابقه خدمات در دو ماه",
          body: [
            `گزارش، ${SANA_SOURCE.hostels.count} خوابگاه تأسیس‌شده در ${SANA_SOURCE.hostels.establishedYear} و ${SANA_SOURCE.hostels.total.toLocaleString("en-US")} نفر-خدمت طی ${SANA_SOURCE.hostels.durationMonths} ماه را ثبت کرده است.`,
            "نفر-خدمت واحد گزارش‌شده خدمات است، نه تعداد افراد یکتا یا پذیرش‌ها. خدمات تکراری ممکن است به یک فرد مربوط باشد. نام دو ماه و شماره صفحه منبع ارائه نشده و استنباط نمی‌شود.",
          ],
          source: "منبع: گزارش دو سالانه زمستان 1398 · یافته تأییدشده ارائه‌شده توسط کاربر؛ شماره صفحه در انتظار تأیید",
        },
        {
          title: "پذیرش در زمان حال",
          body: ["روند پذیرش، شرایط، ظرفیت یا کانال ارجاع فعلی تأیید نشده است. اینستاگرام عمومی برای پرسش درباره وب‌سایت است، نه کانال تأییدشده پذیرش خوابگاه."],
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
          title: "بازتوانی دوازده‌قدمی · در انتظار تأیید",
          body: ["موضوع دوازده‌قدمی برای بررسی منبع درج شده است. متن خوانا و شماره صفحه گزارش ارائه نشده؛ بنابراین هیچ برنامه مشخص دوازده‌قدمی، روش، تعداد شرکت‌کننده یا نتیجه‌ای ادعا نمی‌شود."],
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
      navLabel: "حمایت ازدواج و خانواده",
      eyebrow: "سنا · بازسازی زندگی",
      title: "حمایت ازدواج، خانواده و بازسازی زندگی",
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
      navLabel: "صندوق وام و اشتغال",
      eyebrow: "سنا · قرض‌الحسنه",
      title: "صندوق قرض‌الحسنه و اشتغال",
      description: "برنامه مستند وام قرض‌الحسنه در صفحه 90 گزارش سنا؛ بدون جمع کل تأییدنشده.",
      intro: "گزارش صندوق قرض‌الحسنه و جدول وام را مستند می‌کند و وام ازدواج و کمک مرتبط با اشتغال را در سوابق تاریخی بازگشت اجتماعی ذکر می‌کند.",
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
          title: "اشتغال و بازسازی زندگی",
          body: ["صفحات 130–132، کمک مرتبط با اشتغال و وام ازدواج را در سوابق تاریخی بهبود و بازگشت اجتماعی شرح می‌دهند. هیچ تعداد شغل، نتیجه درآمدی یا پیشنهاد فعلی اشتغال مطرح نمی‌شود."],
          source: "منبع: صفحات 130–132 گزارش",
        },
        {
          title: "بدون آمار مالی ساختگی",
          body: ["هیچ تعداد وام، ارزش کل، رقم بازپرداخت یا ظرفیت وام‌دهی فعلی بدون منبع قابل‌اتکا و تأییدشده بیان نمی‌شود."],
        },
      ],
    },
    gallery: {
      navLabel: "گالری رسانه و گزارش",
      eyebrow: "سنا · آرشیو منابع",
      title: "گالری رسانه و گزارش",
      description: "فهرست منابع گزارش دو سالانه سنا، زمستان 1398، با حفظ حریم خصوصی؛ تصاویر تأییدشده و فایل گزارش هنوز وارد نشده‌اند.",
      intro: "منابع سوابق تاریخی را مرور کنید. این گالری تصویر مددجویان یا شرح‌حال قابل‌شناسایی را بازنشر نمی‌کند.",
      callout: "فایل گزارش و تصاویر آرشیوی تأییدشده هنوز وارد نشده‌اند. موارد زیر ارجاع به منابع هستند، نه اسکن، عکس یا پیوند دانلود.",
      sections: [
        {
          title: "گزارش دو سالانه · زمستان 1398",
          body: [`«${SANA_SOURCE.reportTitle}» · ${SANA_SOURCE.reportPages} صفحه · فارسی · تقویم هجری شمسی. فایل منبع اینجا موجود نیست؛ تا وارد شدن فایل واقعی و بررسی حریم خصوصی، دانلود ارائه نمی‌شود.`],
        },
        {
          title: "غذا و آماده‌سازی چهارشنبه‌ها",
          body: ["صفحه 76: جدول غذا/تغذیه. صفحات 152–155: آماده‌سازی و توزیع غذای چهارشنبه و خدمات. تصاویر تأییدشده بدون هویت قابل‌شناسایی در انتظار ورود هستند؛ هیچ تصویر صفحه گزارش نمایش داده نمی‌شود."],
          source: "ارجاع گزارش: 76 · 152–155",
        },
        {
          title: "خدمات پزشکی و صندوق وام",
          body: ["صفحات 98–99: واحدهای پزشکی و هماهنگی. صفحه 90: جدول وام قرض‌الحسنه. هیچ اسکن جدول یا جمع کل مالی اینجا وارد یا مستقلاً تأیید نشده است."],
          source: "ارجاع گزارش: 90 · 98–99",
        },
        {
          title: "سرپناه و بازسازی زندگی",
          body: ["صفحات 130–132: حمایت کلی در زمینه بهبود، ازدواج، مسکن و اشتغال. یافته چهار خوابگاه جداگانه ارائه شده و شماره صفحه دقیق آن در انتظار تأیید است. شرح‌حال قابل‌شناسایی بازنشر نخواهد شد."],
          source: "ارجاع گزارش: 130–132 · صفحه خوابگاه در انتظار تأیید",
        },
        {
          title: "رسانه آرشیوی مسئولانه",
          body: ["عکس قابل‌شناسایی موجود همچنان از نمایش عمومی حذف می‌ماند. فقط رسانه تأییدشده و غیرقابل‌شناسایی با توضیح تاریخی دقیق قابل افزودن است. هیچ عکس جایگزین یا تصویر ساختگی گزارش تولید نشده است."],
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
            `منبع این سایت گزارش دو سالانه سنا، زمستان 1398 هجری شمسی، با 157 صفحه فارسی است؛ فایل «${SANA_SOURCE.reportTitle}» استفاده می‌کند. ارجاع به صفحات کمک می‌کند خواننده حقایق مستند را از احتیاط تحریریه تشخیص دهد.`,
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
            "خوابگاه‌ها: چهار خوابگاه تأسیس‌شده در 1398؛ 7,560 نفر-خدمت طی دو ماه، نه افراد یکتا؛ شماره صفحه در انتظار تأیید",
            "واحدهای درمانی و همکاری با پزشکان بدون مرز: صفحه 98؛ هماهنگی/ارجاع: صفحه 99",
            "جدول وام قرض‌الحسنه: صفحه 90؛ بدون جمع کل تأییدنشده",
            "بهبود، بازگشت اجتماعی، ازدواج، مسکن و کمک مرتبط با اشتغال: صفحات 130–132",
            "توزیع غذای چهارشنبه، پخت‌وپز و خدمات به زنان بی‌خانمان: صفحات 152–155",
          ],
        },
        {
          title: "دسترسی به منبع و وضعیت وب‌سایت",
          body: ["فایل گزارش برای بررسی مستقل صفحه‌به‌صفحه در این پروژه موجود نیست. این آرشیو از یافته‌های تأییدشده ارائه‌شده توسط کاربر استفاده می‌کند و منابع ناموجود را مشخص می‌کند. هیچ ادعایی درباره ثبت خیریه فعلی، معافیت مالیاتی، تأیید سازمانی یا جمع‌آوری کمک سازمانی برای این وب‌سایت مطرح نمی‌شود."],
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
  return {
    meta: [
      { title },
      { name: "description", content: content.description },
      { property: "og:title", content: title },
      { property: "og:description", content: content.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  };
}
