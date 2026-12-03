import { createFileRoute } from "@tanstack/react-router";
import { StandardPage } from "../components/page-layout";
import { createPageHead } from "../lib/site-content";

export const Route = createFileRoute("/medical-health")({
  head: () => createPageHead("medical"),
  component: MedicalHealthPage,
});

function MedicalHealthPage() {
  return <StandardPage page="medical" />;
}
