export type NetworkId = "trc20" | "bep20";

export const NETWORKS: Record<NetworkId, { label: string; chain: string; fee: string; address: string }> = {
  trc20: { label: "TRC20", chain: "TRON", fee: "TRX", address: "TCvveZUyX48JAohc4ETLp3Nowq25VRtncb" },
  bep20: { label: "BEP20", chain: "BNB Smart Chain", fee: "BNB", address: "0x60dBeD7257Ae5848A33e548075A8D5269724aEf5" },
};

export const SUGGESTED_AMOUNTS = [5, 10, 20, 50, 100] as const;

/** Only published contact channel for this initiative. */
export const INSTAGRAM_URL = "https://www.instagram.com/from.the.streets.with.hope/";
export const INSTAGRAM_HANDLE = "@from.the.streets.with.hope";

/** Parses a custom amount; any positive number is allowed (no cap). Returns null when invalid. */
export function parseAmount(input: string): number | null {
  const t = input.trim().replace(",", ".");
  if (!/^\d+(\.\d{1,6})?$/.test(t)) return null;
  const n = Number(t);
  return n > 0 ? n : null;
}
