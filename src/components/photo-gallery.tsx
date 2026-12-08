import groupPhoto from "../../assets/images/original/IMG-20230318-WA0000.jpg";
import mealPhoto from "../../assets/images/original/IMG-20240105-WA0002.jpg";
import { useLanguage } from "../lib/language";

const photos = [
  {
    src: groupPhoto,
    alt: {
      en: "A group of people standing together for a community photograph.",
      fa: "گروهی از افراد که برای یک عکس یادگاری کنار هم ایستاده‌اند.",
    },
    title: {
      en: "Together, not alone",
      fa: "کنار هم، نه تنها",
    },
    caption: {
      en: "A moment of people gathered together. Every path of help begins by seeing one another and standing side by side.",
      fa: "لحظه‌ای از گردهم‌آمدن آدم‌ها؛ هر مسیر کمک از دیدن یکدیگر و کنار هم ایستادن آغاز می‌شود.",
    },
  },
  {
    src: mealPhoto,
    alt: {
      en: "Hands preparing food beside large bowls of ingredients.",
      fa: "دست‌هایی در حال آماده‌سازی غذا در کنار ظرف‌های بزرگ مواد خوراکی.",
    },
    title: {
      en: "Care begins around a shared table",
      fa: "مراقبت، از سفره‌ای مشترک آغاز می‌شود",
    },
    caption: {
      en: "A glimpse of food preparation. A simple, nourishing meal can be one practical expression of care and dignity.",
      fa: "نمایی از آماده‌سازی غذا؛ یک وعده ساده و مقوی می‌تواند جلوه‌ای عملی از مراقبت و حفظ کرامت باشد.",
    },
  },
];

export function PhotoGallery({ compact = false }: { compact?: boolean }) {
  const { lang } = useLanguage();
  const isFa = lang === "fa";

  return (
    <section aria-labelledby={compact ? "home-photo-title" : "gallery-title"} className={compact ? "border-y border-border bg-card px-5 py-12 sm:px-8 sm:py-16" : "mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14"}>
      <div className="mx-auto max-w-7xl">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">{isFa ? "روایت تصویری" : "A visual record"}</p>
        <h2 id={compact ? "home-photo-title" : "gallery-title"} className="mt-3 font-display text-3xl sm:text-4xl">
          {isFa ? "تصاویر آرشیوی؛ روایت همراهی" : "Archive photographs: stories of care"}
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-muted-foreground">
          {isFa
            ? "این تصاویر از آرشیو پروژه انتخاب شده‌اند. شرح هر عکس فقط بر آنچه در تصویر دیده می‌شود تکیه دارد و ادعای ارائه خدمت فعلی نیست."
            : "These photographs were selected from the project's archive. Captions describe what is visible and do not claim that services are currently operating."}
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {photos.map((photo) => (
            <figure key={photo.title.en} className="overflow-hidden rounded-xl border border-border bg-background shadow-sm">
              <img src={photo.src} alt={photo.alt[lang]} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
              <figcaption className="p-5 sm:p-6">
                <h3 className="font-display text-xl">{photo.title[lang]}</h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{photo.caption[lang]}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
