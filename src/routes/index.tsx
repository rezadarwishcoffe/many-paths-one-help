import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import streetPhoto from "../assets/noudeh_tous_street_meal.jpg.asset.json";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, NETWORKS, SUGGESTED_AMOUNTS, parseAmount, type NetworkId } from "../lib/donation";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Personal Support for Reza — USDT Contributions" },
      { name: "description", content: "Voluntary personal support for Reza, a small coffee-shop owner in Mashhad facing urgent hardship, for basic living costs, food, and his wife's medical visit. No charity registration or tax deductibility is claimed. USDT on TRC20 or BEP20; no wallet connection." },
      { property: "og:title", content: "Personal Support for Reza — USDT Contributions" },
      { property: "og:description", content: "A voluntary personal request for Reza's basic living costs, food, and his wife's medical visit in Mashhad. No charity registration or tax deductibility is claimed." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Lang = "en" | "fa";

const T = {
  en: {
    toggle: "فارسی",
    eyebrow: "Personal request for support",
    title: "Support Reza with USDT",
    intro: "This is a personal request for voluntary support to Reza, a small coffee-shop owner in Mashhad facing urgent hardship. Contributions are intended to help with basic living costs, food, and his wife's medical visit. This page only shows where to send USDT — it never connects to your wallet or sends anything for you.",
    step1: "1. Choose a network",
    step2: "2. Choose an amount",
    suggestedNote: "These are suggested amounts only. You may give any amount — there is no minimum or maximum set by this page.",
    custom: "Custom amount (USDT)",
    customInvalid: "Enter a positive number, e.g. 15 or 12.5",
    step3: "3. Send from your own wallet",
    sendExact: (a: string, n: string) => `Send ${a} USDT on ${n} to:`,
    sendAny: (n: string) => `Send USDT on ${n} to:`,
    copy: "Copy address",
    copied: "Address copied",
    copyFail: "Copy failed — please select and copy the address manually",
    qrAlt: (n: string) => `QR code of the ${n} donation address`,
    warnTitle: "Network must match",
    warn: (n: string, c: string) => `Only send USDT on ${n} (${c}) to this address. Sending on any other network, or sending a different token, can result in permanent loss of funds that cannot be recovered.`,
    howTitle: "How your donation works",
    how: [
      "Selecting an amount here does not start a transfer. You enter the amount manually in your own wallet.",
      "In your wallet, choose USDT and the same network you selected here.",
      "Paste or scan the address, then double-check the first and last characters.",
      "Network fees are paid by you in the network's native coin: TRX for TRC20, BNB for BEP20. Keep a small balance for fees.",
      "Final confirmation of the transfer happens in your wallet. This page does not verify, track or monitor transactions.",
    ],
    safeTitle: "Stay safe",
    safe: "We will never ask for your seed phrase, recovery words or private keys. Anyone who asks for them is not us. This page does not request wallet connections.",
    helpTitle: "Contact & help",
    help: "Questions about this personal request? Message us on Instagram:",
    privacyTitle: "Privacy",
    privacy: "This page uses no cookies, no advertising trackers and no third-party analytics scripts. Your wallet and transaction details are never collected here.",
    photoAlt: "A woman in a patterned headscarf, seated among stones and rubble outdoors, receives a takeaway food container from a person in a dark suit.",
    photoCaption: "From the Streets, With Hope",
    discTitle: "Disclaimer",
    disc: "This is a personal request for support to Reza, not a charity or community-aid program. Contributions are voluntary. No charity registration, tax deductibility or endorsements are claimed. Cryptocurrency transfers are irreversible; please contribute only what you can afford.",
  },
  fa: {
    toggle: "English",
    eyebrow: "درخواست شخصی برای حمایت",
    title: "با USDT از رضا حمایت کنید",
    intro: "این یک درخواست شخصی برای حمایت داوطلبانه از رضا، صاحب یک کافی‌شاپ کوچک در مشهد است که با شرایط دشوار و نیاز فوری به کمک روبه‌روست. کمک‌ها برای تأمین هزینه‌های اولیه زندگی، غذا و ویزیت پزشکی همسرش در نظر گرفته شده‌اند. این صفحه فقط نشان می‌دهد USDT را به کجا بفرستید — هرگز به کیف پول شما وصل نمی‌شود و چیزی را به جای شما ارسال نمی‌کند.",
    step1: "۱. شبکه را انتخاب کنید",
    step2: "۲. مبلغ را انتخاب کنید",
    suggestedNote: "این مبالغ فقط پیشنهادی هستند. می‌توانید هر مبلغی بدهید — این صفحه هیچ حداقل یا حداکثری تعیین نمی‌کند.",
    custom: "مبلغ دلخواه (USDT)",
    customInvalid: "یک عدد مثبت وارد کنید، مثلاً ۱۵ یا 12.5",
    step3: "۳. از کیف پول خودتان ارسال کنید",
    sendExact: (a: string, n: string) => `${a} USDT را در شبکه ${n} به این آدرس بفرستید:`,
    sendAny: (n: string) => `USDT را در شبکه ${n} به این آدرس بفرستید:`,
    copy: "کپی آدرس",
    copied: "آدرس کپی شد",
    copyFail: "کپی انجام نشد — لطفاً آدرس را دستی انتخاب و کپی کنید",
    qrAlt: (n: string) => `کد QR آدرس کمک در شبکه ${n}`,
    warnTitle: "شبکه باید یکسان باشد",
    warn: (n: string, c: string) => `فقط USDT در شبکه ${n} (${c}) را به این آدرس بفرستید. ارسال در هر شبکه دیگر یا ارسال توکن دیگر ممکن است به از دست رفتن دائمی و غیرقابل بازگشت دارایی منجر شود.`,
    howTitle: "روند کمک شما",
    how: [
      "انتخاب مبلغ در این صفحه هیچ انتقالی را آغاز نمی‌کند. مبلغ را خودتان در کیف پول وارد می‌کنید.",
      "در کیف پول خود USDT و همان شبکه‌ای را که اینجا انتخاب کرده‌اید برگزینید.",
      "آدرس را بچسبانید یا اسکن کنید و چند نویسه اول و آخر آن را دوباره بررسی کنید.",
      "کارمزد شبکه را خودتان با ارز اصلی شبکه می‌پردازید: TRX برای TRC20 و BNB برای BEP20.",
      "تأیید نهایی انتقال در کیف پول شما انجام می‌شود. این صفحه تراکنش‌ها را تأیید، پیگیری یا رصد نمی‌کند.",
    ],
    safeTitle: "ایمن بمانید",
    safe: "ما هرگز عبارت بازیابی (Seed Phrase) یا کلید خصوصی شما را درخواست نمی‌کنیم. هر کس آن را بخواهد از طرف ما نیست. این صفحه درخواست اتصال کیف پول ندارد.",
    helpTitle: "تماس و راهنما",
    help: "سوالی درباره این درخواست شخصی دارید؟ در اینستاگرام به ما پیام دهید:",
    privacyTitle: "حریم خصوصی",
    privacy: "این صفحه از کوکی، ردیاب تبلیغاتی یا اسکریپت تحلیلی شخص ثالث استفاده نمی‌کند. اطلاعات کیف پول و تراکنش شما اینجا جمع‌آوری نمی‌شود.",
    photoAlt: "زنی با روسری طرح‌دار که در فضای باز میان سنگ و نخاله نشسته، یک ظرف غذا از فردی با کت‌وشلوار تیره می‌گیرد.",
    photoCaption: "From the Streets, With Hope — از خیابان‌ها، با امید",
    discTitle: "سلب مسئولیت",
    disc: "این یک درخواست شخصی برای حمایت از رضاست، نه یک خیریه یا برنامه کمک‌رسانی اجتماعی. کمک‌ها داوطلبانه‌اند. هیچ ادعایی درباره ثبت خیریه، معافیت مالیاتی یا تأیید نهادها مطرح نمی‌شود. انتقال رمزارز برگشت‌ناپذیر است؛ فقط به اندازه توان خود کمک کنید.",
  },
};

function Index() {
  const [lang, setLang] = useState<Lang>("en");
  const [network, setNetwork] = useState<NetworkId>("trc20");
  const [preset, setPreset] = useState<number | null>(10);
  const [custom, setCustom] = useState("");
  const [copyMsg, setCopyMsg] = useState("");
  const t = T[lang];
  const net = NETWORKS[network];
  const customAmount = custom ? parseAmount(custom) : null;
  const amount = custom ? customAmount : preset;

  async function copy() {
    try {
      await navigator.clipboard.writeText(net.address);
      setCopyMsg(t.copied);
    } catch {
      setCopyMsg(t.copyFail);
    }
    setTimeout(() => setCopyMsg(""), 2500);
  }

  const chip = (active: boolean) =>
    `rounded-lg border px-4 py-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
      active ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:bg-muted"
    }`;

  return (
    <div lang={lang} dir={lang === "fa" ? "rtl" : "ltr"} className="min-h-screen font-sans">
      <header className="mx-auto flex max-w-2xl items-center justify-between px-5 pt-5">
        <span className="text-sm font-semibold text-primary">{t.eyebrow}</span>
        <button
          onClick={() => setLang(lang === "en" ? "fa" : "en")}
          className="rounded-full border border-border px-3 py-1 text-sm hover:bg-muted"
        >
          {t.toggle}
        </button>
      </header>

      <main className="mx-auto max-w-2xl space-y-6 px-5 pb-16 pt-8">
        <section>
          <h1 className="font-display text-4xl leading-tight sm:text-5xl">{t.title}</h1>
          <p className="mt-4 text-muted-foreground">{t.intro}</p>
        </section>

        <figure className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <img
            src={streetPhoto.url}
            alt={t.photoAlt}
            width={865}
            height={1536}
            decoding="async"
            className="aspect-[4/5] w-full object-cover object-[50%_40%] sm:aspect-[3/2]"
          />
          <figcaption className="px-4 py-3 text-sm font-medium text-muted-foreground">{t.photoCaption}</figcaption>
        </figure>

        <section className="space-y-6 rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-7">
          <fieldset>
            <legend className="mb-3 font-semibold">{t.step1}</legend>
            <div className="grid grid-cols-2 gap-3" role="radiogroup">
              {(Object.keys(NETWORKS) as NetworkId[]).map((id) => (
                <button key={id} role="radio" aria-checked={network === id} onClick={() => setNetwork(id)} className={chip(network === id)}>
                  <span className="block text-base">USDT · {NETWORKS[id].label}</span>
                  <span className="block text-xs opacity-80">{NETWORKS[id].chain}</span>
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-1 font-semibold">{t.step2}</legend>
            <p className="mb-3 text-sm text-muted-foreground">{t.suggestedNote}</p>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
              {SUGGESTED_AMOUNTS.map((a) => (
                <button
                  key={a}
                  aria-pressed={!custom && preset === a}
                  onClick={() => { setPreset(a); setCustom(""); }}
                  className={`${chip(!custom && preset === a)} last:col-span-2 sm:last:col-span-1`}
                >
                  {a}
                </button>
              ))}
            </div>
            <label htmlFor="custom" className="mt-4 block text-sm font-medium">{t.custom}</label>
            <input
              id="custom"
              inputMode="decimal"
              dir="ltr"
              value={custom}
              onChange={(e) => setCustom(e.target.value)}
              placeholder="e.g. 50"
              aria-invalid={!!custom && customAmount === null}
              aria-describedby="custom-err"
              className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-3 focus-visible:outline-2 focus-visible:outline-ring"
            />
            <p id="custom-err" className="mt-1 min-h-5 text-sm text-destructive">
              {custom && customAmount === null ? t.customInvalid : ""}
            </p>
          </fieldset>

          <div>
            <h2 className="mb-3 font-semibold">{t.step3}</h2>
            <div role="alert" className="mb-4 rounded-xl border-2 border-accent bg-warning p-4 text-warning-foreground">
              <p className="font-semibold">⚠ {t.warnTitle}: {net.label}</p>
              <p className="mt-1 text-sm">{t.warn(net.label, net.chain)}</p>
            </div>
            <p className="text-sm">{amount ? t.sendExact(String(amount), net.label) : t.sendAny(net.label)}</p>
            <div className="mt-3 flex flex-col items-center gap-4 sm:flex-row sm:items-start">
              <div className="shrink-0 rounded-xl border border-border bg-card p-3">
                <QRCodeSVG value={net.address} size={168} level="M" role="img" aria-label={t.qrAlt(net.label)} />
              </div>
              <div className="w-full min-w-0">
                <code dir="ltr" className="block break-all rounded-lg bg-muted p-3 font-mono text-sm select-all" data-testid="address">
                  {net.address}
                </code>
                <button onClick={copy} className="mt-3 w-full rounded-lg bg-primary px-4 py-3 font-medium text-primary-foreground hover:bg-primary/90 sm:w-auto">
                  {t.copy}
                </button>
                <p aria-live="polite" className="mt-2 min-h-5 text-sm text-primary">{copyMsg}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-card p-5 sm:p-7">
          <h2 className="font-display text-2xl">{t.howTitle}</h2>
          <ul className="mt-3 list-disc space-y-2 ps-5 text-sm">
            {t.how.map((h) => <li key={h}>{h}</li>)}
          </ul>
        </section>

        <section className="rounded-2xl border border-destructive/40 bg-card p-5 sm:p-7">
          <h2 className="font-display text-2xl">{t.safeTitle}</h2>
          <p className="mt-2 text-sm">{t.safe}</p>
        </section>

        <div className="grid gap-6 sm:grid-cols-2">
          <section className="rounded-2xl bg-secondary p-5">
            <h2 className="font-semibold">{t.helpTitle}</h2>
            <p className="mt-2 text-sm text-secondary-foreground">
              {t.help}{" "}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                dir="ltr"
                className="font-medium text-primary underline underline-offset-4"
              >
                {INSTAGRAM_HANDLE}
              </a>
            </p>
          </section>
          <section className="rounded-2xl bg-secondary p-5">
            <h2 className="font-semibold">{t.privacyTitle}</h2>
            <p className="mt-2 text-sm text-secondary-foreground">{t.privacy}</p>
          </section>
        </div>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-2xl px-5 py-8 text-sm text-muted-foreground">
          <h2 className="font-semibold text-foreground">{t.discTitle}</h2>
          <p className="mt-2">{t.disc}</p>
        </div>
      </footer>
    </div>
  );
}
