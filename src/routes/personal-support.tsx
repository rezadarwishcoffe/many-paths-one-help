import { createFileRoute } from "@tanstack/react-router";
import { StandardPage } from "../components/page-layout";
import { createPageHead } from "../lib/site-content";

export const Route = createFileRoute("/personal-support")({
  head: () => createPageHead("personal"),
  component: PersonalSupportPage,
});

function PersonalSupportPage() {
  return <StandardPage page="personal" />;
}
