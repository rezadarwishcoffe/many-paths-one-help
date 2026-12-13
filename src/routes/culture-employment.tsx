import { createFileRoute } from "@tanstack/react-router";
import { StandardPage } from "../components/page-layout";
import { createPageHead } from "../lib/site-content";

export const Route = createFileRoute("/culture-employment")({
  head: () => createPageHead("culture"),
  component: () => <StandardPage page="culture" />,
});
