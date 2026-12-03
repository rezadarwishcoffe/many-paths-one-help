import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { BookOpen, CalendarDays, Handshake, Instagram, Soup } from "lucide-react";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, SANA_SOURCE } from "../lib/sana";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "From the Streets, With Hope — SANA Historical Record" },
      {
        name: "description",
        content:
          "The documented history of SANA's community food-support work in Mashhad, drawn from its 157-page Persian report. Historical activities only; no current impact or donation claims.",
      },
      { property: "og:title", content: "From the Streets, With Hope — SANA Historical Record" },
      {
        property: "og:description",
        content:
          "Explore SANA's documented community food-support history in Mashhad, with clearly labelled archival records in English and Persian.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

type Lang = "en" | "fa";

const T = {
  en: {
    toggle: "فارسی",
    switchLabel: "Switch to Persian",
    skip: "Skip to main content",
    brand: "From the Streets, With Hope",
    brandSub: "SANA · Public historical record",
    navArchive: "Historical record",
    navContact: "Contact",
    eyebrow: "Community food support · Mashhad",
    title: "Food, dignity and a history of collective care.",
    intro:
      "SANA is a public-benefit organization in Mashhad, founded and officially active from 1396. Its documented work focuses on supporting unhoused and street-living people, including community food assistance.",
    scope:
      "This website presents a historical record. It does not claim that the activities described here are operating today.",
    primaryCta: "Explore the historical record",
    secondaryCta: "Contact & support interest",
    visualAlt: "A neutral illustration of a warm bowl of food.",
    visualTitle: "A place for the approved visual archive",
    visualNote:
      "Approved archival photographs are being added. No identifiable images of vulnerable people are displayed without informed consent.",
    foundedLabel: "Founded & officially active",
    reportLabel: "Two-year source report",
    locationLabel: "Documented location",
    pages: "pages",
    archiveLabel: "From the source report",
    archiveTitle: "Historical record",
    archiveIntro: `These are historical activities documented in «${SANA_SOURCE.reportTitle}», not claims of current activity.`,
    foundationTitle: "Foundation & public-benefit work",
    foundationText:
      "The report identifies 1396 as the year SANA was founded and became officially active, with a focus on supporting unhoused and street-living people in Mashhad.",
    iranianCalendar: "Iranian calendar",
    campaignsTitle: "Campaigns & collaborations",
    campaignsText: "The report documents campaigns and collaborations during 1394–1398.",
    reportPages: "Report pages",
    foodTitle: "Wednesday food support",
    foodText:
      "The report documents Wednesday food distribution, cooking activities, and services to unhoused women.",
    sourceTitle: "About the source",
    sourceText: `This historical record is drawn from the 157-page Persian report «${SANA_SOURCE.reportTitle}». Page references follow that report. No current service levels, impact totals or registration claims are made here.`,
    contactLabel: "A neutral way to get in touch",
    contactTitle: "Contact & support interest",
    contactText:
      "For questions about the initiative, its documented history, or to express interest in supporting community food assistance, contact the public Instagram account.",
    contactNote:
      "This website does not currently publish wallet addresses, accept cryptocurrency, or process donations.",
    contactCta: "Open Instagram",
    privacyTitle: "Privacy & dignity",
    privacyText:
      "No third-party analytics or advertising cookies are used on this page. Archival photography will only be added in approved, non-identifying forms or with informed consent.",
    footer: "A bilingual historical record of SANA's community food-support work in Mashhad.",
  },
  fa: {
    toggle: "English",
    switchLabel: "تغییر زبان به انگلیسی",
    skip: "رفتن به محتوای اصلی",
    brand: "از خیابان‌ها، با امید",
    brandSub: "جمعیت مردمی سنا · آرشیو تاریخی",
    navArchive: "آرشیو فعالیت‌های گذشته",
    navContact: "تماس",
    eyebrow: "حمایت غذایی اجتماعی · مشهد",
    title: "غذا، کرامت و روایتی از همراهی جمعی.",
    intro:
      "جمعیت مردمی سنا یک سازمان منفعت‌عمومی در مشهد است که تأسیس و فعالیت رسمی آن از سال ۱۳۹۶ آغاز شده است. فعالیت‌های مستندشده آن بر حمایت از افراد بی‌خانمان و ساکن در خیابان، از جمله کمک غذایی اجتماعی، متمرکز بوده است.",
    scope:
      "این وب‌سایت آرشیوی تاریخی ارائه می‌کند و ادعایی درباره فعال بودن این برنامه‌ها در زمان حال ندارد.",
    primaryCta: "مشاهده آرشیو فعالیت‌های گذشته",
    secondaryCta: "تماس و اعلام علاقه‌مندی به حمایت",
    visualAlt: "تصویرسازی خنثی از یک کاسه غذای گرم.",
    visualTitle: "جای تصاویر تأییدشده آرشیو",
    visualNote:
      "تصاویر تأییدشده آرشیوی در حال افزوده شدن هستند. بدون رضایت آگاهانه، هیچ تصویر قابل‌شناسایی از افراد آسیب‌پذیر نمایش داده نمی‌شود.",
    foundedLabel: "تأسیس و آغاز فعالیت رسمی",
    reportLabel: "گزارش دو سالانه",
    locationLabel: "محل فعالیت مستند",
    pages: "صفحه",
    archiveLabel: "برگرفته از گزارش",
    archiveTitle: "آرشیو فعالیت‌های گذشته",
    archiveIntro: `فعالیت‌های زیر، رویدادهای گذشته‌ای هستند که در «${SANA_SOURCE.reportTitle}» مستند شده‌اند، نه ادعایی درباره فعالیت فعلی.`,
    foundationTitle: "تأسیس و فعالیت منفعت‌عمومی",
    foundationText:
      "گزارش، سال ۱۳۹۶ را سال تأسیس و آغاز فعالیت رسمی سنا معرفی می‌کند؛ با تمرکز بر حمایت از افراد بی‌خانمان و ساکن در خیابان در مشهد.",
    iranianCalendar: "تقویم ایران",
    campaignsTitle: "پویش‌ها و همکاری‌ها",
    campaignsText: "گزارش، پویش‌ها و همکاری‌های سال‌های ۱۳۹۴ تا ۱۳۹۸ را مستند می‌کند.",
    reportPages: "صفحات گزارش",
    foodTitle: "حمایت غذایی چهارشنبه‌ها",
    foodText:
      "گزارش، توزیع غذا در روزهای چهارشنبه، پخت‌وپز و ارائه خدمات به زنان بی‌خانمان را مستند می‌کند.",
    sourceTitle: "درباره منبع",
    sourceText: `این آرشیو تاریخی از گزارش فارسی ۱۵۷ صفحه‌ای «${SANA_SOURCE.reportTitle}» استخراج شده است. ارجاع به صفحات بر اساس همین گزارش است. هیچ ادعایی درباره میزان خدمات فعلی، آمار تأثیر یا وضعیت ثبت کنونی مطرح نمی‌شود.`,
    contactLabel: "راهی شفاف برای ارتباط",
    contactTitle: "تماس و اعلام علاقه‌مندی به حمایت",
    contactText:
      "برای پرسش درباره جمعیت، تاریخچه مستندشده یا اعلام علاقه‌مندی به حمایت از کمک غذایی اجتماعی، با حساب عمومی اینستاگرام در تماس باشید.",
    contactNote:
      "این وب‌سایت در حال حاضر هیچ آدرس کیف پولی منتشر نمی‌کند، رمزارز دریافت نمی‌کند و پرداخت یا کمک مالی را پردازش نمی‌کند.",
    contactCta: "مشاهده اینستاگرام",
    privacyTitle: "حریم خصوصی و کرامت",
    privacyText:
      "این صفحه از تحلیل‌گر شخص ثالث یا کوکی تبلیغاتی استفاده نمی‌کند. عکس‌های آرشیوی فقط در صورت تأیید و غیرقابل‌شناسایی بودن، یا با رضایت آگاهانه افزوده خواهند شد.",
    footer: "آرشیوی دوزبانه از فعالیت‌های مستند حمایت غذایی اجتماعی جمعیت مردمی سنا در مشهد.",
  },
};

function Index() {
  const [lang, setLang] = useState<Lang>("en");
  const t = T[lang];
  const localize = (value: string | number) =>
    lang === "fa"
      ? String(value).replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)] ?? digit)
      : String(value);

  const historyItems = [
    {
      icon: CalendarDays,
      title: t.foundationTitle,
      text: t.foundationText,
      meta: `${localize(SANA_SOURCE.foundedYear)} · ${t.iranianCalendar}`,
    },
    {
      icon: Handshake,
      title: t.campaignsTitle,
      text: t.campaignsText,
      meta: `${t.reportPages} ${localize(SANA_SOURCE.campaignPages)} · ${localize(SANA_SOURCE.campaignYears)}`,
    },
    {
      icon: Soup,
      title: t.foodTitle,
      text: t.foodText,
      meta: `${t.reportPages} ${localize(SANA_SOURCE.foodPages)}`,
    },
  ];

  return (
    <div lang={lang} dir={lang === "fa" ? "rtl" : "ltr"} className="min-h-screen font-sans">
      <a
        href="#main-content"
        className="sr-only z-50 rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {t.skip}
      </a>

      <header className="border-b border-border/70 bg-background/95">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <div className="min-w-0">
            <p className="font-display text-lg font-semibold leading-tight text-primary sm:text-xl">{t.brand}</p>
            <p className="mt-1 text-xs text-muted-foreground">{t.brandSub}</p>
          </div>
          <div className="flex shrink-0 items-center gap-5">
            <nav aria-label={lang === "fa" ? "ناوبری اصلی" : "Main navigation"} className="hidden gap-5 text-sm sm:flex">
              <a href="#historical-record" className="hover:text-primary hover:underline hover:underline-offset-4">
                {t.navArchive}
              </a>
              <a href="#contact" className="hover:text-primary hover:underline hover:underline-offset-4">
                {t.navContact}
              </a>
            </nav>
            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "fa" : "en")}
              aria-label={t.switchLabel}
              className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {t.toggle}
            </button>
          </div>
        </div>
      </header>

      <main id="main-content">
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-20 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">{t.eyebrow}</p>
            <h1 className="mt-5 max-w-3xl font-display text-4xl leading-[1.12] sm:text-6xl">{t.title}</h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">{t.intro}</p>
            <p className="mt-4 max-w-2xl border-s-2 border-accent ps-4 text-sm leading-7">{t.scope}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="#historical-record"
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-primary px-5 py-3 text-center font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {t.primaryCta}
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-12 items-center justify-center rounded-lg border border-border bg-card px-5 py-3 text-center font-medium transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {t.secondaryCta}
              </a>
            </div>
          </div>

          <figure className="overflow-hidden rounded-3xl border border-border bg-secondary shadow-sm">
            <div
              role="img"
              aria-label={t.visualAlt}
              className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-secondary p-8"
            >
              <div aria-hidden="true" className="absolute -end-16 -top-16 size-48 rounded-full border border-primary/15" />
              <div aria-hidden="true" className="absolute -bottom-20 -start-12 size-56 rounded-full border border-primary/15" />
              <div aria-hidden="true" className="flex size-36 items-center justify-center rounded-full border border-primary/20 bg-background shadow-sm sm:size-44">
                <Soup className="size-20 text-primary sm:size-24" strokeWidth={1.25} />
              </div>
            </div>
            <figcaption className="border-t border-border/70 px-5 py-5 sm:px-6">
              <p className="font-display text-xl">{t.visualTitle}</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{t.visualNote}</p>
            </figcaption>
          </figure>
        </section>

        <section aria-label={lang === "fa" ? "اطلاعات منبع" : "Source information"} className="border-y border-border bg-card">
          <dl className="mx-auto grid max-w-6xl grid-cols-1 divide-y divide-border px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8 rtl:sm:divide-x-reverse">
            <div className="py-6 sm:px-6 sm:py-8">
              <dt className="text-sm text-muted-foreground">{t.foundedLabel}</dt>
              <dd className="mt-2 font-display text-3xl">{localize(SANA_SOURCE.foundedYear)}</dd>
            </div>
            <div className="py-6 sm:px-6 sm:py-8">
              <dt className="text-sm text-muted-foreground">{t.reportLabel}</dt>
              <dd className="mt-2 font-display text-3xl">
                {localize(SANA_SOURCE.reportPages)} <span className="text-base">{t.pages}</span>
              </dd>
            </div>
            <div className="py-6 sm:px-6 sm:py-8">
              <dt className="text-sm text-muted-foreground">{t.locationLabel}</dt>
              <dd className="mt-2 font-display text-3xl">{lang === "fa" ? "مشهد" : "Mashhad"}</dd>
            </div>
          </dl>
        </section>

        <section id="historical-record" aria-labelledby="history-heading" className="scroll-mt-8 px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">{t.archiveLabel}</p>
              <h2 id="history-heading" className="mt-3 font-display text-3xl sm:text-5xl">
                {t.archiveTitle}
              </h2>
              <p className="mt-5 text-base leading-8 text-muted-foreground">{t.archiveIntro}</p>
            </div>

            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              {historyItems.map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.title} className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-7">
                    <Icon aria-hidden="true" className="size-7 text-primary" strokeWidth={1.6} />
                    <h3 className="mt-6 font-display text-2xl leading-snug">{item.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">{item.text}</p>
                    <p className="mt-6 border-t border-border pt-4 text-sm font-medium text-primary">{item.meta}</p>
                  </article>
                );
              })}
            </div>

            <aside className="mt-8 flex gap-4 rounded-2xl bg-secondary p-5 sm:p-6" aria-labelledby="source-heading">
              <BookOpen aria-hidden="true" className="mt-1 size-6 shrink-0 text-primary" strokeWidth={1.6} />
              <div>
                <h3 id="source-heading" className="font-semibold">{t.sourceTitle}</h3>
                <p className="mt-2 text-sm leading-7 text-secondary-foreground">{t.sourceText}</p>
              </div>
            </aside>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-8 border-y border-border bg-card px-5 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_0.72fr] lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">{t.contactLabel}</p>
              <h2 id="contact-heading" className="mt-3 font-display text-3xl sm:text-4xl">{t.contactTitle}</h2>
              <p className="mt-5 max-w-2xl leading-8 text-muted-foreground">{t.contactText}</p>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-primary px-5 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <Instagram aria-hidden="true" className="size-5" />
                <span>{t.contactCta}</span>
                <span dir="ltr" className="text-sm opacity-90">{INSTAGRAM_HANDLE}</span>
              </a>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-muted-foreground">{t.contactNote}</p>
            </div>
            <aside className="rounded-2xl border border-border bg-background p-6">
              <h3 className="font-display text-2xl">{t.privacyTitle}</h3>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{t.privacyText}</p>
            </aside>
          </div>
        </section>
      </main>

      <footer className="px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-lg text-foreground">{t.brand}</p>
          <p className="max-w-xl leading-6">{t.footer}</p>
        </div>
      </footer>
    </div>
  );
}
