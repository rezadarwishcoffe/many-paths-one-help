import { createFileRoute } from "@tanstack/react-router";
import { StandardPage } from "../components/page-layout";
import { createPageHead } from "../lib/site-content";

export const Route = createFileRoute("/marriage-support")({
  head: () => createPageHead("marriage"),
  component: MarriageSupportPage,
});

function MarriageSupportPage() {
  return <StandardPage page="marriage" />;
}
