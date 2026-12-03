import { createFileRoute } from "@tanstack/react-router";
import { StandardPage } from "../components/page-layout";
import { createPageHead } from "../lib/site-content";

export const Route = createFileRoute("/shelter-accommodation")({
  head: () => createPageHead("shelter"),
  component: ShelterAccommodationPage,
});

function ShelterAccommodationPage() {
  return <StandardPage page="shelter" />;
}
