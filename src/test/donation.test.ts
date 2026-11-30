import { describe, it, expect } from "vitest";
import { NETWORKS, parseAmount } from "../lib/donation";

describe("donation rules", () => {
  it("uses the exact recipient addresses", () => {
    expect(NETWORKS.trc20.address).toBe("TCvveZUyX48JAohc4ETLp3Nowq25VRtncb");
    expect(NETWORKS.bep20.address).toBe("0x60dBeD7257Ae5848A33e548075A8D5269724aEf5");
  });
  it("accepts custom amounts above suggestions (no cap)", () => {
    expect(parseAmount("250")).toBe(250);
    expect(parseAmount("1000000")).toBe(1000000);
  });
  it("rejects zero, negative and non-numeric", () => {
    expect(parseAmount("0")).toBeNull();
    expect(parseAmount("-5")).toBeNull();
    expect(parseAmount("abc")).toBeNull();
  });
});
