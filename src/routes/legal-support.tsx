import { createFileRoute } from "@tanstack/react-router";
import { StandardPage } from "../components/page-layout";
import { createPageHead } from "../lib/site-content";

export const Route = createFileRoute("/legal-support")({
  head: () => createPageHead("legal"),
  component: () => <StandardPage page="legal" />,
});
