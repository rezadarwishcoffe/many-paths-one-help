import { createFileRoute } from "@tanstack/react-router";
import { StandardPage } from "../components/page-layout";
import { createPageHead } from "../lib/site-content";

export const Route = createFileRoute("/media-report")({
  head: () => createPageHead("gallery"),
  component: MediaReportPage,
});

function MediaReportPage() {
  return <StandardPage page="gallery" />;
}