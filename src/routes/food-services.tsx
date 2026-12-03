import { createFileRoute } from "@tanstack/react-router";
import { StandardPage } from "../components/page-layout";
import { createPageHead } from "../lib/site-content";

export const Route = createFileRoute("/food-services")({
  head: () => createPageHead("food"),
  component: FoodServicesPage,
});

function FoodServicesPage() {
  return <StandardPage page="food" />;
}
