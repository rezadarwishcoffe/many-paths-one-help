import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Copy, HandHeart, HeartHandshake, ShieldCheck, Snowflake, Wallet } from "lucide-react";
import { useLanguage } from "../lib/language";
import { PAGE_PATHS } from "../lib/site-content";
import { INSTAGRAM_URL } from "../lib/sana";
import { SupportRequestForm } from "./support-request-form";
import darvishCoffeePhoto from "../../assets/images/original/IMG-20250604-WA0003.jpeg";

const WALLETS = [
  { network: "TRON", standard: "TRC20", address: "TUFJnXeR6KfN2FWGpsQYYhvm1H8JXN1UyF" },
  { network: "BNB Smart Chain", standard: "BEP20", address: "0x60dBeD7257Ae5848A33e548075A8D5269724aEf5" },
];

export function PersonalSupportPage() {
  const { lang } = useLanguage();
  const fa = lang === "fa";
  const Arrow = fa ? ArrowLeft : ArrowRight;
  const [copied, setCopied] = useState("");

  async function copyAddress(address: string) {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(address);
      window.setTimeout(() => setCopied(""), 2200);
    } catch {
      setCopied("");
    }
  }

  return (
    <>
      <section className="personal-hero px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-9 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm font-bold tracking-wide text-primary">{fa ? "روایت شخصی رضا · مشهد" : "Reza’s personal story · Mashhad"}</p>
            <h1 className="mt-4 font-display text-4xl leading-[1.16] sm:text-5xl">{fa ? "من روزی بی‌سرپناه بودم. حالا خودم به کمک نیاز دارم." : "I once had no home. Today, I need a helping hand."}</h1>
            <p className="mt-6 max-w-3xl text-base leading-8 text-secondary-foreground">{fa ? "این را آسان نمی‌نویسم. سال‌ها تلاش کردم از روزهای سخت عبور کنم، کنار دیگران بایستم و زندگی مستقلی بسازم. حالا شرایطی پیش آمده که برای حفظ خانه، کار و آرامش خانواده‌ام به همراهی نیاز دارم." : "It is not easy for me to write these words. I spent years finding my way forward, standing beside others and rebuilding an independent life. Now I am facing a period when I need support to protect my home, my work and my family’s stability."}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href="#ways-to-help" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-bold text-primary-foreground shadow-raised hover:bg-primary/90">{fa ? "راه‌های حمایت" : "Ways to help"} <Arrow className="size-4" /></a>
              <a href="#usdt-support" className="inline-flex min-h-14 items-center justify-center rounded-xl border border-primary/30 bg-card px-6 py-3 font-bold text-primary hover:bg-secondary">{fa ? "آدرس‌های حمایت با تتر" : "USDT addresses"}</a>
            </div>
          </div>
          <figure className="overflow-hidden rounded-[1.6rem] border border-border bg-card shadow-card">
            <img src={darvishCoffeePhoto} alt={fa ? "قهوه‌فروشی درویش؛ بخشی از تلاش رضا برای ساختن دوباره زندگی" : "Darvish Coffee, part of Reza’s effort to rebuild his life"} className="aspect-[4/3] w-full object-cover object-[center_58%]" loading="eager" />
            <figcaption className="px-5 py-4 text-sm leading-7 text-muted-foreground">{fa ? "قهوه درویش برای من فقط یک مغازه نبود؛ تلاشی بود برای دوباره روی پای خود ایستادن." : "Darvish Coffee was more than a shop to me. It was an effort to stand on my own feet again."}</figcaption>
          </figure>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16" aria-labelledby="life-story-heading">
        <div className="max-w-3xl">
          <p className="text-sm font-bold text-primary">{fa ? "مسیر زندگی من" : "The road that brought me here"}</p>
          <h2 id="life-story-heading" className="mt-3 font-display text-3xl sm:text-4xl">{fa ? "از بی‌خانمانی تا خدمت، و از ساختن تا دوباره کمک خواستن" : "From homelessness to service, from rebuilding to asking for help"}</h2>
        </div>
        <div className="story-timeline mt-9 grid gap-5 md:grid-cols-2">
          <article className="story-step"><span>01</span><h3>{fa ? "من هم روزی در خیابان بودم" : "I have known life on the streets"}</h3><p>{fa ? "بی‌خانمانی برای من یک واژه یا یک آمار نیست؛ بخشی از گذشته خودم است. می‌دانم نداشتن جای امن برای خوابیدن چه‌قدر می‌تواند آدم را تنها و آسیب‌پذیر کند." : "Homelessness is not a word or a statistic to me. It is part of my own past. I know how exposed and alone a person can feel without a safe place to sleep."}</p></article>
          <article className="story-step"><span>02</span><h3>{fa ? "سنا؛ بازگشت به زندگی و ایستادن کنار دیگران" : "SENA: rebuilding and standing beside others"}</h3><p>{fa ? "در سال ۱۳۹۶، پس از بازگشت خودم به زندگی، سنا را برای حمایت از افراد بی‌سرپناه پایه‌گذاری کردم. حدود شش سال و نیم، بی‌مزد و با تمام توان در این مسیر خدمت کردم." : "In 2017, after rebuilding my own life, I helped establish SENA to support people without shelter. For around six and a half years, I served in that work without pay and gave it everything I could."}</p></article>
          <article className="story-step"><span>03</span><h3>{fa ? "قهوه درویش؛ تلاش برای استقلال" : "Darvish Coffee: a path toward independence"}</h3><p>{fa ? "بعدتر قهوه‌فروشی درویش را راه انداختم تا با کار خودم زندگی‌ام را اداره کنم و دوباره روی پای خودم بایستم. این کسب‌وکار برای من حاصل سال‌ها تلاش و امید بود." : "Later, I opened Darvish Coffee to support myself through my own work and build a stable life. The shop represented years of effort and hope."}</p></article>
          <article className="story-step"><span>04</span><h3>{fa ? "امروز؛ روزهای سخت و درخواست همراهی" : "Today: a difficult season and a request for support"}</h3><p>{fa ? "افت شدید فروش، بدهی‌ها و اجاره‌های عقب‌افتاده، ادامه کار و حفظ خانه را دشوار کرده است. این درخواست را مطرح می‌کنم چون در این مرحله به کمک واقعی برای عبور از بحران نیاز دارم." : "A sharp fall in sales, debts and overdue rent have made it difficult to keep the business going and protect our home. I am making this request because I need practical help to get through this period."}</p></article>
        </div>
      </section>

      <section className="personal-now px-5 py-12 sm:px-8 sm:py-14">
        <div className="mx-auto grid max-w-7xl gap-7 lg:grid-cols-[1fr_1fr]">
          <article>
            <div className="flex items-center gap-2 text-sm font-bold"><HeartHandshake className="size-5" />{fa ? "خانواده‌ام" : "My family"}</div>
            <h2 className="mt-3 font-display text-3xl">{fa ? "بهاره و من در تلاشیم این روزها را پشت سر بگذاریم." : "Bahareh and I are trying to get through this together."}</h2>
            <p className="mt-4 text-sm leading-8">{fa ? "بهاره در تمام این مسیر کنار من بوده است. حالا فشار مالی و نگرانی درباره نیازهای ضروری و درمانی، زندگی روزمره‌مان را سخت‌تر کرده. کمک شما می‌تواند بخشی از این فشار را کم کند و فرصتی برای رسیدگی به اولویت‌های فوری بدهد." : "Bahareh has been beside me through this journey. Financial pressure and concerns about essential and medical needs have made daily life harder. Your support can ease some of that pressure and give us room to address urgent priorities."}</p>
          </article>
          <article className="rounded-[1.5rem] border border-primary/15 bg-card p-6 shadow-card sm:p-8">
            <div className="flex items-center gap-2 text-sm font-bold text-primary"><Snowflake className="size-5" />{fa ? "آدم‌هایی که هنوز در خیابان‌اند" : "People still sleeping outside"}</div>
            <h2 className="mt-3 font-display text-3xl">{fa ? "سرمای زمستان را نباید تنهایی تحمل کرد." : "No one should face winter alone."}</h2>
            <p className="mt-4 text-sm leading-8 text-muted-foreground">{fa ? "من روزهایی را به یاد دارم که داشتن یک جای امن، غذای گرم یا کسی که حال آدم را بپرسد چقدر مهم بود. برای همین نمی‌خواهم آدم‌هایی را که امروز در خیابان می‌خوابند فراموش کنم. کمک به این مسیر می‌تواند صرف تهیه پتو، لباس گرم، غذای گرم، رفت‌وآمد به جای امن یا دسترسی به مراقبت ضروری شود؛ بسته به نیاز و امکان واقعی." : "I remember how much a safe place, a warm meal or someone checking in could matter. I do not want to forget people sleeping outdoors today. Support for this purpose can go toward blankets, warm clothes, hot food, transport to a safer place or essential care, depending on actual needs and what is possible."}</p>
          </article>
        </div>
      </section>

      <section id="ways-to-help" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-12 sm:px-8 sm:py-16">
        <div className="max-w-3xl"><p className="text-sm font-bold text-primary">{fa ? "دو مسیر برای همراهی" : "Two ways to stand beside us"}</p><h2 className="mt-3 font-display text-3xl sm:text-4xl">{fa ? "شما انتخاب می‌کنید کمک‌تان به کدام مسیر برسد." : "You can choose where your support is directed."}</h2><p className="mt-4 text-sm leading-8 text-muted-foreground">{fa ? "هر دو مسیر برای من ارزشمندند. لطفاً هنگام تماس یا ارسال رسید، هدف مورد نظرتان را مشخص کنید تا درخواست‌تان درست ثبت شود." : "Both purposes matter to me. Please state your intended purpose when you contact me or share a transfer receipt so your support can be recorded correctly."}</p></div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <article className="help-path help-path-personal"><HandHeart className="size-8" /><h3>{fa ? "۱. حمایت از رضا و خانواده‌اش" : "1. Support Reza and his family"}</h3><p>{fa ? "برای کمک به اجاره و حفظ سرپناه، هزینه‌های ضروری زندگی، ادامه کار قهوه درویش و رسیدگی به نیازهای فوری خانواده." : "To help with rent and keeping our home, essential living costs, keeping Darvish Coffee going and urgent family needs."}</p><a href="#usdt-support">{fa ? "مشاهده روش حمایت" : "See how to support"}</a></article>
          <article className="help-path help-path-community"><Snowflake className="size-8" /><h3>{fa ? "۲. کمک به افراد بی‌سرپناه" : "2. Help people without shelter"}</h3><p>{fa ? "برای تهیه اقلام ضروری زمستانی مانند پتو، لباس گرم و غذای گرم، و کمک به دسترسی به جای امن یا مراقبت ضروری؛ متناسب با امکانات واقعی." : "For winter essentials such as blankets, warm clothing and hot food, and helping people reach safer shelter or essential care, according to what is practically available."}</p><a href="#usdt-support">{fa ? "مشاهده روش حمایت" : "See how to support"}</a></article>
        </div>
      </section>

      <section id="usdt-support" className="wallet-section px-5 py-12 sm:px-8 sm:py-16">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center gap-3"><Wallet className="size-7 text-primary" /><div><p className="text-sm font-bold text-primary">{fa ? "حمایت بین‌المللی با تتر" : "International support with USDT"}</p><h2 className="mt-2 font-display text-3xl">{fa ? "آدرس‌ها و شبکه‌های انتقال" : "Wallet addresses and networks"}</h2></div></div>
          <p className="mt-4 text-sm leading-8 text-muted-foreground">{fa ? "فقط USDT و فقط روی شبکه دقیقاً مشخص‌شده ارسال کنید. انتخاب شبکه اشتباه ممکن است باعث از دست رفتن دارایی شود." : "Send USDT only, and only on the exact network shown. Choosing the wrong network can result in lost funds."}</p>
          <div className="mt-7 grid gap-4">
            {WALLETS.map((wallet) => <article key={wallet.standard} className="wallet-card"><div className="flex flex-wrap items-center justify-between gap-2"><h3>{wallet.network}</h3><span>{wallet.standard}</span></div><code dir="ltr" className="wallet-address">{wallet.address}</code><button type="button" onClick={() => void copyAddress(wallet.address)} className="copy-wallet">{copied === wallet.address ? <Check className="size-4" /> : <Copy className="size-4" />}{copied === wallet.address ? (fa ? "کپی شد" : "Copied") : (fa ? "کپی آدرس" : "Copy address")}</button></article>)}
          </div>
          <aside className="mt-6 rounded-2xl border border-primary/15 bg-card p-5 text-sm leading-8 text-muted-foreground">
            <p>{fa ? "در حال حاضر همین آدرس‌ها برای هر دو هدف نمایش داده می‌شوند و سایت پرداخت یا تفکیک خودکار تراکنش‌ها ندارد. پس از انتقال، هش تراکنش یا رسید را همراه با مشخص‌کردن هدف کمک از راه ارتباطی زیر بفرستید." : "The same addresses are currently displayed for both purposes, and the website does not process payments or automatically separate transactions. After transferring, send the transaction hash or receipt and clearly state your intended purpose through the contact channel below."}</p>
            <p className="mt-3">{fa ? "پیش از ارسال، شبکه و آدرس را دوباره بررسی کنید. عبارت بازیابی، کلید خصوصی یا اطلاعات ورود کیف پول را برای هیچ‌کس نفرستید." : "Double-check the network and address before sending. Never share a wallet seed phrase, private key or login details with anyone."}</p>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-12 items-center justify-center rounded-xl bg-primary px-5 py-3 font-bold text-primary-foreground">{fa ? "ارسال پیام و رسید" : "Send a message or receipt"}</a>
          </aside>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-5 pb-12 sm:px-8"><SupportRequestForm /></div>
      <section className="border-t border-border bg-card px-5 py-10 sm:px-8"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4"><p className="max-w-2xl text-sm leading-7 text-muted-foreground">{fa ? "این درخواست شخصی است و به معنای درخواست کمک از طرف سنا یا یک خیریه ثبت‌شده نیست. درباره هدف کمک و جزئیات انتقال، شفاف و مستقیم گفت‌وگو می‌کنیم." : "This is a personal request, not a request made on behalf of SENA or a registered charity. We can discuss the intended purpose and transfer details openly and directly."}</p><Link to={PAGE_PATHS.about} className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-primary/20 px-5 py-3 font-semibold">{fa ? "درباره آرشیو سنا" : "About the SENA archive"} <Arrow className="size-4" /></Link></div></section>
    </>
  );
}
