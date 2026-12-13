import { createFileRoute } from "@tanstack/react-router";
import { StandardPage } from "../components/page-layout";
import { createPageHead } from "../lib/site-content";

export const Route = createFileRoute("/research-learning")({
  head: () => createPageHead("research"),
  component: () => <StandardPage page="research" />,
});
