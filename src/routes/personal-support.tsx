import { createFileRoute } from "@tanstack/react-router";
import { PersonalSupportPage } from "../components/personal-support-page";

export const Route = createFileRoute("/personal-support")({
  head: () => ({
    meta: [
      { title: "Reza’s Story & Personal Support | From the Streets, With Hope" },
      { name: "description", content: "A first-person account of Reza’s journey from homelessness to community service, and a transparent request for personal and winter support." },
      { property: "og:title", content: "Reza’s Story & Personal Support | From the Streets, With Hope" },
      { property: "og:description", content: "A personal story of rebuilding, family hardship and solidarity with people experiencing homelessness." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PersonalSupportPage,
});
