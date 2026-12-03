import { createFileRoute } from "@tanstack/react-router";
import { StandardPage } from "../components/page-layout";
import { createPageHead } from "../lib/site-content";

export const Route = createFileRoute("/about")({
  head: () => createPageHead("about"),
  component: AboutPage,
});

function AboutPage() {
  return <StandardPage page="about" />;
}
