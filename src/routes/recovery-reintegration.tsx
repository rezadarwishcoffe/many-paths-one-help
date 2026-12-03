import { createFileRoute } from "@tanstack/react-router";
import { StandardPage } from "../components/page-layout";
import { createPageHead } from "../lib/site-content";

export const Route = createFileRoute("/recovery-reintegration")({
  head: () => createPageHead("recovery"),
  component: RecoveryReintegrationPage,
});

function RecoveryReintegrationPage() {
  return <StandardPage page="recovery" />;
}
