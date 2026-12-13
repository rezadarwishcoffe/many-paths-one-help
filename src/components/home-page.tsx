import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, BookOpen, HandHeart, ShieldCheck, Images } from "lucide-react";
import { useLanguage } from "../lib/language";
import { COMMON_COPY, HOME_COPY, PAGE_PATHS, PAGES, SERVICE_KEYS } from "../lib/site-content";
import { SANA_SOURCE } from "../lib/sana";
import { Button } from "./ui/button";
import { PAGE_ICONS } from "./page-layout";
import { PhotoGallery } from "./photo-gallery";
import groupPhoto from "../../assets/images/original/IMG-20230318-WA0000.jpg";

export function HomePage() {
  const { lang, localize } = useLanguage();
  const home = HOME_COPY[lang];
  const common = COMMON_COPY[lang];
  const Arrow = lang === "fa" ? ArrowLeft : ArrowRight;

  return (
    <>
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 sm:px-8 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">{localize(home.eyebrow)}</p>
          <h1 className="mt-5 max-w-4xl font-display text-4xl leading-[1.12] sm:text-6xl">{localize(home.title)}</h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">{localize(home.intro)}</p>
          <p className="mt-4 max-w-3xl border-s-2 border-accent ps-4 text-sm leading-7">{localize(home.scope)}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button asChild className="h-auto min-h-14 whitespace-normal">
              <Link
                to={PAGE_PATHS.personal}
                className="home-cta inline-flex min-h-14 items-center justify-center rounded-xl bg-primary px-5 py-3 text-center text-base font-extrabold text-primary-foreground shadow-raised hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {lang === "fa" ? "چطور می‌توانم کمک کنم؟" : "How can I help?"}
                <Arrow aria-hidden="true" className="ms-2 size-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-auto min-h-14 whitespace-normal">
              <a
                href="#documented-services"
                className="inline-flex min-h-14 items-center justify-center rounded-xl border border-primary/20 bg-card px-5 py-3 text-center text-base font-semibold shadow-sm hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {home.servicesCta}
              </a>
            </Button>
            <Button asChild variant="outline" className="h-auto min-h-14 whitespace-normal">
              <Link
                to={PAGE_PATHS.about}
                className="inline-flex min-h-14 items-center justify-center rounded-xl border border-primary/20 bg-card px-5 py-3 text-center text-base font-semibold shadow-sm hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {home.aboutCta}
              </Link>
            </Button>
          </div>
        </div>

        <figure className="overflow-hidden rounded-2xl border border-border bg-secondary shadow-card">
          <img
            src={groupPhoto}
            alt={lang === "fa" ? "گروهی از افراد که برای یک عکس یادگاری کنار هم ایستاده‌اند." : "A group of people standing together for a community photograph."}
            className="aspect-[4/3] w-full object-cover"
            fetchPriority="high"
          />
          <figcaption className="border-t border-border/70 px-5 py-5 sm:px-6">
            <div className="flex items-center gap-2">
              <ShieldCheck aria-hidden="true" className="size-5 text-primary" />
              <p className="font-display text-xl">{lang === "fa" ? "کنار هم، نه تنها" : "Together, not alone"}</p>
            </div>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {lang === "fa"
                ? "لحظه‌ای از گردهم‌آمدن آدم‌ها؛ هر مسیر کمک از دیدن یکدیگر و کنار هم ایستادن آغاز می‌شود."
                : "A moment of people gathered together. Every path of help begins by seeing one another and standing side by side."}
            </p>
          </figcaption>
        </figure>
      </section>

      <PhotoGallery compact />

      <section aria-label={lang === "fa" ? "ارقام تاریخی گزارش" : "Historical report figures"} className="border-t border-border bg-secondary px-5 py-8 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold text-primary">{localize(common.period)} · {lang === "fa" ? "ارقام تاریخی؛ نه آمار فعلی" : "Historical figures, not current totals"}</p>
          <dl className="mt-5 grid gap-6 sm:grid-cols-3">
            <div><dt className="text-sm text-muted-foreground">{lang === "fa" ? "خوابگاه تأسیس‌شده در 1398" : "Hostels established in 1398"}</dt><dd className="mt-2 font-display text-3xl">{localize(SANA_SOURCE.hostels.count)}</dd></div>
            <div><dt className="text-sm text-muted-foreground">{lang === "fa" ? "نفر-خدمت خوابگاه طی دو ماه" : "Hostel person-services over two months"}</dt><dd className="mt-2 font-display text-3xl">{localize(SANA_SOURCE.hostels.total.toLocaleString("en-US"))}</dd><p className="mt-2 text-xs text-muted-foreground">{lang === "fa" ? "نه افراد یکتا یا تعداد پذیرش" : "Not unique people or an admissions count"}</p></div>
            <div><dt className="text-sm text-muted-foreground">{lang === "fa" ? "جمع چاپ‌شده جدول غذا · صفحه 76" : "Printed food-table total · page 76"}</dt><dd className="mt-2 font-display text-3xl">{localize(SANA_SOURCE.foodPrintedTotal.toLocaleString("en-US"))}</dd><p className="mt-2 text-xs text-muted-foreground">{localize(lang === "fa" ? "سال‌های 1395، 1397، 1398؛ نه افراد یکتا" : "1395, 1397, 1398; not unique beneficiaries")}</p></div>
          </dl>
          <p className="mt-6 max-w-4xl text-sm leading-7 text-secondary-foreground">{common.trust}</p>
        </div>
      </section>

      <section id="documented-services" className="scroll-mt-28 border-y border-border bg-card px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">{home.servicesEyebrow}</p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl">{home.servicesTitle}</h2>
          <p className="mt-4 max-w-3xl leading-7 text-muted-foreground">{localize(home.servicesText)}</p>
          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICE_KEYS.map((key) => {
              const Icon = PAGE_ICONS[key];
              const page = PAGES[lang][key];
              return (
                <Link
                  key={key}
                  to={PAGE_PATHS[key]}
                  className="home-topic-card group flex min-h-64 flex-col rounded-2xl border border-border bg-card p-6 shadow-card transition-all hover:-translate-y-1 hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <Icon aria-hidden="true" className="size-7 text-primary" strokeWidth={1.5} />
                  <h3 className="mt-5 font-display text-2xl">{page.navLabel}</h3>
                  <p className="mt-3 flex-1 text-sm leading-7 text-muted-foreground">{localize(page.intro)}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    {lang === "fa" ? "مشاهده صفحه" : "View page"}
                    <Arrow aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <article className="rounded-2xl border border-border border-s-4 border-accent bg-warning p-6 text-warning-foreground shadow-card sm:p-8">
            <HandHeart aria-hidden="true" className="size-8" strokeWidth={1.5} />
            <p className="mt-5 text-sm font-semibold">{home.personalEyebrow}</p>
            <h2 className="mt-2 font-display text-3xl">{home.personalTitle}</h2>
            <p className="mt-4 text-sm leading-7">{localize(home.personalText)}</p>
            <Link
              to={PAGE_PATHS.personal}
              className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-xl border border-current px-5 py-3 text-base font-semibold shadow-sm hover:bg-background/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {home.personalCta}
              <Arrow aria-hidden="true" className="size-4" />
            </Link>
          </article>

          <article className="rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8">
            <BookOpen aria-hidden="true" className="size-8 text-primary" strokeWidth={1.5} />
            <p className="mt-5 text-sm font-semibold text-primary">{home.sourceEyebrow}</p>
            <h2 className="mt-2 font-display text-3xl">{home.sourceTitle}</h2>
            <p className="mt-4 text-sm leading-7 text-secondary-foreground">{localize(home.sourceText)}</p>
            <Link
              to={PAGE_PATHS.about}
              className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-5 py-3 text-base font-semibold text-primary-foreground shadow-raised hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {home.sourceCta}
              <Arrow aria-hidden="true" className="size-4" />
            </Link>
          </article>
        </div>
      </section>
    </>
  );
}
