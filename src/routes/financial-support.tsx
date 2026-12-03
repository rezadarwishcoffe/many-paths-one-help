import { createFileRoute } from "@tanstack/react-router";
import { StandardPage } from "../components/page-layout";
import { createPageHead } from "../lib/site-content";

export const Route = createFileRoute("/financial-support")({
  head: () => createPageHead("financial"),
  component: FinancialSupportPage,
});

function FinancialSupportPage() {
  return <StandardPage page="financial" />;
}
