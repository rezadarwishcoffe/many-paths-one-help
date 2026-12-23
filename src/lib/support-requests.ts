const SUPABASE_URL = "https://yzletbjxpqpbiuucmgag.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_KJ5i-W6lAehyhcBxljqm4Q_Ez0j2Y1H";

export type SupportRequest = {
  support_type: "personal_support" | "homeless_support" | "general";
  name: string;
  email?: string;
  message: string;
};

export async function submitSupportRequest(request: SupportRequest): Promise<void> {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/support_requests`, {
    method: "POST",
    headers: {
      apikey: SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({ ...request, source: "website" }),
  });

  if (!response.ok) {
    throw new Error(`Submission failed (${response.status})`);
  }
}
