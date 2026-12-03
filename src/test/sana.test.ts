import { describe, expect, it } from "vitest";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, SANA_SOURCE } from "../lib/sana";

describe("SANA source facts", () => {
  it("records 1396 as the year SANA was founded and officially active", () => {
    expect(SANA_SOURCE.foundedYear).toBe("1396");
  });

  it("attributes campaigns and collaborations to 1394–1398 on report pages 50–55", () => {
    expect(SANA_SOURCE.campaignYears).toBe("1394–1398");
    expect(SANA_SOURCE.campaignPages).toBe("50–55");
  });

  it("attributes the food-distribution record to report pages 152–155", () => {
    expect(SANA_SOURCE.foodPages).toBe("152–155");
  });

  it("identifies the supplied report as 157 pages", () => {
    expect(SANA_SOURCE.reportPages).toBe(157);
  });

  it("publishes only the supplied Instagram contact channel", () => {
    expect(INSTAGRAM_URL).toBe("https://www.instagram.com/from.the.streets.with.hope/");
    expect(INSTAGRAM_HANDLE).toBe("@from.the.streets.with.hope");
  });
});
