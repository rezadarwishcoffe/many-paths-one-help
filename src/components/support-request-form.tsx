import { useState, type FormEvent } from "react";
import { useLanguage } from "../lib/language";
import { submitSupportRequest, type SupportRequest } from "../lib/support-requests";

export function SupportRequestForm() {
  const { lang } = useLanguage();
  const fa = lang === "fa";
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [supportType, setSupportType] = useState<SupportRequest["support_type"]>("personal_support");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const request: SupportRequest = {
      support_type: supportType,
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    };
    setStatus("sending");
    try {
      await submitSupportRequest(request);
      form.reset();
      setSupportType("personal_support");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="mt-12 rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8" aria-labelledby="support-request-title">
      <h2 id="support-request-title" className="font-display text-2xl">
        {fa ? "فرم ارتباط و اعلام حمایت" : "Contact & offer support"}
      </h2>
      <p className="mt-2 text-sm leading-7 text-muted-foreground">
        {fa
          ? "اگر می‌خواهید درباره حمایت شخصی یا کمک به افراد بی‌خانمان صحبت کنید، پیام خود را بفرستید. اطلاعات این فرم فقط برای پیگیری درخواست استفاده می‌شود."
          : "If you would like to discuss personal support or helping people experiencing homelessness, send a message. Details are used only to follow up on your request."}
      </p>
      <form className="mt-6 grid gap-4" onSubmit={handleSubmit}>
        <label className="grid gap-2 text-sm font-semibold">
          {fa ? "موضوع پیام" : "I would like to"}
          <select value={supportType} onChange={(event) => setSupportType(event.target.value as SupportRequest["support_type"])} className="min-h-12 rounded-xl border border-input bg-background px-3 font-normal">
            <option value="personal_support">{fa ? "گفت‌وگو درباره حمایت از رضا" : "Discuss supporting Reza"}</option>
            <option value="homeless_support">{fa ? "کمک به افراد بی‌خانمان" : "Help people experiencing homelessness"}</option>
            <option value="general">{fa ? "پرسش یا موضوع دیگر" : "Ask a general question"}</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold">
          {fa ? "نام" : "Name"}
          <input name="name" required minLength={2} maxLength={100} autoComplete="name" className="min-h-12 rounded-xl border border-input bg-background px-3 font-normal" />
        </label>
        <label className="grid gap-2 text-sm font-semibold">
          {fa ? "ایمیل (اختیاری)" : "Email (optional)"}
          <input name="email" type="email" maxLength={254} autoComplete="email" className="min-h-12 rounded-xl border border-input bg-background px-3 font-normal" />
        </label>
        <label className="grid gap-2 text-sm font-semibold">
          {fa ? "پیام" : "Message"}
          <textarea name="message" required minLength={10} maxLength={3000} rows={5} className="rounded-xl border border-input bg-background p-3 font-normal" />
        </label>
        <p className="text-xs leading-6 text-muted-foreground">
          {fa ? "لطفاً اطلاعات حساس بانکی یا پزشکی ارسال نکنید." : "Please do not include sensitive banking or medical information."}
        </p>
        <button type="submit" disabled={status === "sending"} className="min-h-12 rounded-xl bg-primary px-5 py-3 font-bold text-primary-foreground shadow-raised disabled:opacity-60">
          {status === "sending" ? (fa ? "در حال ارسال..." : "Sending…") : (fa ? "ارسال پیام" : "Send message")}
        </button>
        {status === "success" ? <p role="status" className="text-sm font-semibold text-primary">{fa ? "پیام شما ثبت شد. ممنون از همراهی‌تان." : "Your message was received. Thank you."}</p> : null}
        {status === "error" ? <p role="alert" className="text-sm font-semibold text-destructive">{fa ? "ارسال انجام نشد. اتصال اینترنت را بررسی و دوباره تلاش کنید." : "Could not send. Check your connection and try again."}</p> : null}
      </form>
    </section>
  );
}
