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

  it("attributes Wednesday food distribution to report pages 152–155", () => {
    expect(SANA_SOURCE.foodPages).toBe("152–155");
  });

  it("identifies the supplied report as 157 pages", () => {
    expect(SANA_SOURCE.reportPages).toBe(157);
  });

  it("preserves six historical food entries and their three stated years", () => {
    expect(SANA_SOURCE.foodProgramEntries).toBe(6);
    expect(SANA_SOURCE.foodTablePage).toBe("76");
    expect([...SANA_SOURCE.foodYears]).toEqual(["1395", "1397", "1398"]);
  });

  it("preserves 16,560 as the supplied printed food-table total", () => {
    expect(SANA_SOURCE.foodPrintedTotal).toBe(16560);
  });

  it("keeps the medical and referral findings on pages 98 and 99", () => {
    expect(SANA_SOURCE.medicalUnitsPage).toBe("98");
    expect(SANA_SOURCE.medicalCoordinationPage).toBe("99");
  });

  it("keeps the loan table on page 90", () => {
    expect(SANA_SOURCE.loanTablePage).toBe("90");
  });

  it("attributes anonymized reintegration examples to pages 130–132", () => {
    expect(SANA_SOURCE.reintegrationPages).toBe("130–132");
  });

  it("publishes only the supplied Instagram contact channel", () => {
    expect(INSTAGRAM_URL).toBe("https://www.instagram.com/from.the.streets.with.hope/");
    expect(INSTAGRAM_HANDLE).toBe("@from.the.streets.with.hope");
  });

});
