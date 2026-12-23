import { describe, expect, it } from "vitest";
import { localizeDigits } from "../lib/language";
import { PAGE_PATHS, PAGES } from "../lib/site-content";

describe("bilingual number formatting", () => {
  it("uses Persian digits and a Persian thousands separator", () => {
    expect(localizeDigits("16,560", "fa")).toBe("۱۶٬۵۶۰");
  });

  it("preserves English figures unchanged", () => {
    expect(localizeDigits("16,560", "en")).toBe("16,560");
  });

  it("provides a navigation label for every page in both languages", () => {
    const pageKeys = Object.keys(PAGE_PATHS) as Array<keyof typeof PAGE_PATHS>;

    for (const lang of ["en", "fa"] as const) {
      for (const page of pageKeys) {
        expect(PAGES[lang][page].navLabel, `${lang} translation for ${page}`).toBeTruthy();
      }
    }
  });

  it("keeps the recently added service labels in their intended languages", () => {
    expect(PAGES.en.legal.navLabel).toBe("Legal support");
    expect(PAGES.fa.legal.navLabel).toBe("حمایت حقوقی");
    expect(PAGES.en.culture.navLabel).toBe("Culture, sport & employment");
    expect(PAGES.fa.culture.navLabel).toBe("فرهنگ، ورزش و اشتغال");
  });
});
