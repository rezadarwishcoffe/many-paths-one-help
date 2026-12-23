import { Link } from "@tanstack/react-router";
import {
  BookOpen,
  FileText,
  Images,
  HandCoins,
  HandHeart,
  HeartHandshake,
  House,
  Instagram,
  ShieldCheck,
  Soup,
  Sprout,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "../lib/sana";
import { useLanguage } from "../lib/language";
import { COMMON_COPY, PAGE_PATHS, PAGES, SERVICE_KEYS, type PageKey } from "../lib/site-content";
import { Button } from "./ui/button";
import darvishCoffeePhoto from "../../assets/images/original/IMG-20250604-WA0003.jpeg";
import { SupportRequestForm } from "./support-request-form";

export const PAGE_ICONS: Record<PageKey, LucideIcon> = {
  personal: HandHeart,
  food: Soup,
  medical: Stethoscope,
  shelter: House,
  recovery: Sprout,
  marriage: HeartHandshake,
  financial: HandCoins,
  about: BookOpen,
  gallery: Images,
  legal: ShieldCheck,
  research: BookOpen,
  casework: HandHeart,
  culture: Sprout,
};

export function StandardPage({ page }: { page: PageKey }) {
  const { lang, localize } = useLanguage();
  const content = PAGES[lang][page];
  const common = COMMON_COPY[lang];
  const Icon = PAGE_ICONS[page];
  const isPersonal = page === "personal";

  return (
    <>
      <section className="border-b border-border bg-card">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1fr_18rem] lg:items-center">
          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold text-primary">
                {isPersonal ? <HandHeart aria-hidden="true" className="size-4" /> : <FileText aria-hidden="true" className="size-4" />}
                {isPersonal ? common.personalBadge : common.historical}
              </span>
              <span className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">{localize(content.eyebrow)}</span>
              {!isPersonal ? <span className="text-xs text-muted-foreground">{localize(common.period)}</span> : null}
            </div>
            <h1 className="mt-6 font-display text-4xl leading-[1.15] sm:text-5xl">{localize(content.title)}</h1>
            <p className="mt-5 max-w-3xl text-base leading-8 text-muted-foreground sm:text-lg">{localize(content.intro)}</p>
          </div>
          <div aria-hidden="true" className="hidden aspect-square items-center justify-center rounded-full border border-primary/15 bg-secondary lg:flex">
            <div className="flex size-36 items-center justify-center rounded-full border border-primary/20 bg-background shadow-sm">
              <Icon className="size-20 text-primary" strokeWidth={1.25} />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
        <aside
          className={`flex gap-3 rounded-2xl border border-border border-s-4 p-5 text-sm leading-7 shadow-card ${
            isPersonal ? "border-accent bg-warning text-warning-foreground" : "border-primary/15 bg-secondary text-secondary-foreground"
          }`}
        >
          <ShieldCheck aria-hidden="true" className="mt-1 size-5 shrink-0" />
          <p>{localize(content.callout)}</p>
        </aside>

        {!isPersonal ? <p className="mt-5 max-w-4xl text-sm leading-7 text-muted-foreground">{common.trust}</p> : null}

        {page === "food" ? (
          <figure className="mt-10 overflow-hidden rounded-2xl border border-border bg-card shadow-card">
            <img
              src={darvishCoffeePhoto}
              alt={lang === "fa" ? "نمای بیرونی قهوه‌فروشی درویش، محل توزیع غذای ثبت‌شده در آرشیو پروژه" : "The exterior of Darvish Coffee, the food-distribution location identified in the project archive"}
              className="aspect-[4/3] w-full object-cover object-[center_58%] sm:aspect-[16/9]"
              loading="lazy"
              decoding="async"
            />
            <figcaption className="border-t border-border px-5 py-4 text-sm font-semibold leading-7 text-secondary-foreground sm:px-6">
              {lang === "fa"
                ? "قهوه‌فروشی درویش — محل توزیع غذای معرفی‌شده در آرشیو پروژه."
                : "Darvish Coffee — the food-distribution location identified in the project archive."}
            </figcaption>
          </figure>
        ) : null}

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {content.sections.map((section) => (
            <article key={section.title} className="min-w-0 rounded-2xl border border-border bg-card p-6 shadow-card [overflow-wrap:anywhere] sm:p-7">
              <h2 className="font-display text-2xl leading-snug">{localize(section.title)}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph} className="mt-4 text-sm leading-7 text-muted-foreground">
                  {localize(paragraph)}
                </p>
              ))}
              {section.bullets ? (
                <ul className="mt-4 list-disc space-y-2 ps-5 text-sm leading-7 text-muted-foreground">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{localize(bullet)}</li>
                  ))}
                </ul>
              ) : null}
              {section.source ? (
                <p className="mt-6 border-t border-border pt-4 text-xs font-semibold text-primary">{localize(section.source)}</p>
              ) : null}
            </article>
          ))}
        </div>
      </div>

      {isPersonal ? <div className="mx-auto max-w-7xl px-5 sm:px-8"><SupportRequestForm /></div> : null}

      <nav aria-label={lang === "fa" ? "صفحه‌های مرتبط" : "Related pages"} className="mx-auto flex max-w-7xl flex-wrap gap-2 px-5 pb-12 sm:px-8">
        {[...SERVICE_KEYS, "personal", "about", "gallery"].filter((key) => key !== page).map((key) => {
          const related = key as PageKey;
          return <Button key={related} asChild variant="outline" className="h-auto min-h-12 whitespace-normal text-start"><Link to={PAGE_PATHS[related]}>{PAGES[lang][related].navLabel}</Link></Button>;
        })}
      </nav>

      <section className="border-t border-border bg-card px-5 py-12 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl">{isPersonal && lang === "fa" ? "پرسش درباره درخواست شخصی" : isPersonal ? "Questions about the personal request?" : common.contactTitle}</h2>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              {isPersonal && lang === "fa"
                ? "از طریق حساب عمومی اینستاگرام تماس بگیرید. این کانال ارتباطی به معنای خیریه ثبت‌شده نیست."
                : isPersonal
                  ? "Use the public Instagram contact. This contact channel does not represent a registered charity."
                  : common.contactText}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="outline" className="h-auto min-h-14">
            <Link
              to={PAGE_PATHS.about}
              className="inline-flex min-h-14 items-center justify-center rounded-xl border border-primary/20 bg-card px-5 py-3 text-base font-semibold shadow-sm hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {common.about}
            </Link>
            </Button>
            <Button asChild className="h-auto min-h-14">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-base font-semibold text-primary-foreground shadow-raised hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <Instagram aria-hidden="true" className="size-5" />
              <span dir="ltr">{INSTAGRAM_HANDLE}</span>
            </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
