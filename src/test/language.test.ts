import { describe, expect, it } from "vitest";
import { localizeDigits } from "../lib/language";

describe("bilingual number formatting", () => {
  it("uses Persian digits and a Persian thousands separator", () => {
    expect(localizeDigits("16,560", "fa")).toBe("۱۶٬۵۶۰");
  });

  it("preserves English figures unchanged", () => {
    expect(localizeDigits("16,560", "en")).toBe("16,560");
  });
});
