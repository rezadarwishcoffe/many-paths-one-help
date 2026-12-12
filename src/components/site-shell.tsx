import { Link, useLocation } from "@tanstack/react-router";
import { BookOpen, ChevronDown, HandHeart, Menu } from "lucide-react";
import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { Button } from "./ui/button";
import { COMMON_COPY, PAGE_PATHS, PAGES, SERVICE_KEYS } from "../lib/site-content";
import { useLanguage } from "../lib/language";

function closeDetails(event: MouseEvent<HTMLAnchorElement>) {
  event.currentTarget.closest("details")?.removeAttribute("open");
}

export function SiteShell({ children }: { children: ReactNode }) {
  const { lang, setLang } = useLanguage();
  const common = COMMON_COPY[lang];
  const pages = PAGES[lang];
  const pathname = useLocation({ select: (location) => location.pathname });
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const closeMenus = () => headerRef.current?.querySelectorAll("details[open]").forEach((menu) => menu.removeAttribute("open"));
    closeMenus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const openMenu = headerRef.current?.querySelector("details[open]");
      const summary = openMenu?.querySelector("summary");
      closeMenus();
      summary?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) closeMenus();
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [pathname, lang]);

  return (
    <div lang={lang} dir={lang === "fa" ? "rtl" : "ltr"} className="min-h-screen font-sans">
      <a
        href="#main-content"
        className="sr-only z-[60] rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {common.skip}
      </a>

      <header ref={headerRef} className="sticky top-0 z-50 border-b border-border/80 bg-card/95 shadow-sm backdrop-blur-sm">
        <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-4 sm:flex sm:justify-between sm:px-8">
          <Link to="/" className="group min-w-0" aria-label={`${common.brand} — ${common.home}`}>
            <span className="block font-display text-lg font-semibold leading-tight text-primary group-hover:underline group-hover:underline-offset-4 sm:text-xl">
              {common.brand}
            </span>
            <span className="mt-1 block truncate text-xs text-muted-foreground">{common.brandSub}</span>
          </Link>
          <Button
            variant="outline"
            type="button"
            onClick={() => setLang(lang === "en" ? "fa" : "en")}
            aria-label={common.switchLabel}
            className="min-h-12 shrink-0 rounded-xl border border-primary bg-primary px-4 py-2 text-base font-bold text-primary-foreground shadow-raised transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {common.toggle}
          </Button>
        </div>

        <nav aria-label={common.navigation} className="mx-auto hidden max-w-7xl items-center gap-1 border-t border-border/60 px-6 py-2 md:flex lg:px-8">
          <NavLink to="/" label={common.home} />
          <details className="group relative">
            <summary className="flex min-h-12 cursor-pointer list-none items-center gap-1 rounded-xl border border-primary/10 bg-secondary px-4 py-2 text-base font-bold text-secondary-foreground shadow-sm transition-colors hover:bg-primary hover:text-primary-foreground [&::-webkit-details-marker]:hidden">
              {common.services}
              <ChevronDown aria-hidden="true" className="size-4 transition-transform group-open:rotate-180" />
            </summary>
            <div className="absolute start-0 top-full z-50 mt-1 w-72 rounded-xl border border-border bg-card p-2 shadow-lg">
              {SERVICE_KEYS.map((key) => (
                <Link
                  key={key}
                  to={PAGE_PATHS[key]}
                  onClick={closeDetails}
                  activeProps={{ className: "bg-secondary text-primary" }}
                  className="block rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-muted"
                >
                  {pages[key].navLabel}
                </Link>
              ))}
            </div>
          </details>
          <NavLink to={PAGE_PATHS.personal} label={common.personal} />
          <NavLink to={PAGE_PATHS.about} label={common.about} />
          <NavLink to={PAGE_PATHS.gallery} label={common.gallery} />
        </nav>

        <details className="border-t border-border/60 md:hidden">
          <summary className="m-3 flex min-h-12 cursor-pointer list-none items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-base font-bold text-primary-foreground shadow-raised [&::-webkit-details-marker]:hidden">
            <Menu aria-hidden="true" className="size-4" />
            {common.menu}
          </summary>
          <nav aria-label={common.navigation} className="grid gap-1 border-t border-border/60 bg-card px-4 py-4 sm:grid-cols-2">
            <MobileLink to="/" label={common.home} />
            {SERVICE_KEYS.map((key) => (
              <MobileLink key={key} to={PAGE_PATHS[key]} label={pages[key].navLabel} />
            ))}
            <MobileLink to={PAGE_PATHS.personal} label={common.personal} />
            <MobileLink to={PAGE_PATHS.about} label={common.about} />
            <MobileLink to={PAGE_PATHS.gallery} label={common.gallery} />
          </nav>
        </details>
      </header>

      <main id="main-content">{children}</main>

      <footer className="border-t border-border bg-card">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-8 md:grid-cols-[1fr_1.2fr]">
          <div>
            <p className="font-display text-xl text-primary">{common.brand}</p>
            <p className="mt-3 max-w-md text-sm leading-7 text-muted-foreground">{common.footerNote}</p>
            <p className="mt-3 text-xs text-muted-foreground">{common.footerPrivacy}</p>
          </div>
          <div className="grid grid-cols-2 gap-x-5 gap-y-3 text-sm sm:grid-cols-3">
            {SERVICE_KEYS.map((key) => (
              <Link key={key} to={PAGE_PATHS[key]} className="hover:text-primary hover:underline hover:underline-offset-4">
                {pages[key].navLabel}
              </Link>
            ))}
            <Link to={PAGE_PATHS.personal} className="flex items-center gap-2 hover:text-primary hover:underline hover:underline-offset-4">
              <HandHeart aria-hidden="true" className="size-4 shrink-0" />
              {common.personal}
            </Link>
            <Link to={PAGE_PATHS.about} className="flex items-center gap-2 hover:text-primary hover:underline hover:underline-offset-4">
              <BookOpen aria-hidden="true" className="size-4 shrink-0" />
              {common.about}
            </Link>
            <Link to={PAGE_PATHS.gallery} className="hover:text-primary hover:underline hover:underline-offset-4">
              {common.gallery}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

type AppPath = "/" | (typeof PAGE_PATHS)[keyof typeof PAGE_PATHS];

function NavLink({ to, label }: { to: AppPath; label: string }) {
  return (
    <Link
      to={to}
      activeProps={{ className: "bg-secondary text-primary" }}
      activeOptions={{ exact: to === "/" }}
      className="inline-flex min-h-12 items-center rounded-xl border border-primary/10 bg-secondary px-4 py-2 text-base font-bold text-secondary-foreground shadow-sm transition-colors hover:bg-primary hover:text-primary-foreground"
    >
      {label}
    </Link>
  );
}

function MobileLink({ to, label }: { to: AppPath; label: string }) {
  return (
    <Link
      to={to}
      onClick={closeDetails}
      activeProps={{ className: "bg-secondary text-primary" }}
      activeOptions={{ exact: to === "/" }}
      className="flex min-h-12 items-center rounded-xl border border-primary/10 bg-secondary px-4 py-3 text-base font-semibold text-secondary-foreground shadow-sm transition-colors hover:bg-primary hover:text-primary-foreground"
    >
      {label}
    </Link>
  );
}
