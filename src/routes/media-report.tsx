import { createFileRoute } from "@tanstack/react-router";
import { useLanguage } from "../lib/language";
import { PhotoGallery } from "../components/photo-gallery";

export const Route = createFileRoute("/media-report")({
  head: () => ({
    meta: [
      { title: "Archive photographs | From the Streets, With Hope" },
      {
        name: "description",
        content: "A bilingual gallery of selected archive photographs, with captions grounded in visible details and careful historical context.",
      },
      { property: "og:title", content: "Archive photographs | From the Streets, With Hope" },
      {
        property: "og:description",
        content: "Selected archive photographs with bilingual, respectful captions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MediaReportPage,
});

function MediaReportPage() {
  const { lang } = useLanguage();
  return (
    <>
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-primary">
            {lang === "fa" ? "آرشیو تصویری" : "Photo archive"}
          </p>
          <h1 className="mt-4 font-display text-4xl sm:text-5xl">
            {lang === "fa" ? "تصاویر و روایت‌ها" : "Photographs and stories"}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-muted-foreground">
            {lang === "fa"
              ? "گزیده‌ای از تصاویر آرشیوی پروژه، همراه با کپشن‌هایی دقیق و محترمانه. این تصاویر سوابق گذشته‌اند و به‌معنای فعال‌بودن خدمات در زمان حاضر نیستند."
              : "A selection of photographs from the project archive, with accurate and respectful captions. These are historical records, not a claim that services are currently operating."}
          </p>
        </div>
      </header>
      <PhotoGallery />
    </>
  );
}
