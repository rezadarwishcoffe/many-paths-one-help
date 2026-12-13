import { createFileRoute } from "@tanstack/react-router";
import { StandardPage } from "../components/page-layout";
import { createPageHead } from "../lib/site-content";

export const Route = createFileRoute("/casework-family-support")({
  head: () => createPageHead("casework"),
  component: () => <StandardPage page="casework" />,
});
