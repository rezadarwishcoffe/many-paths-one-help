import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "../components/home-page";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "From the Streets to Hope | Reza’s Story and Solidarity" },
      {
        name: "description",
        content:
          "A first-person story of rebuilding life, personal hardship and standing beside people experiencing homelessness.",
      },
      { property: "og:title", content: "From the Streets, With Hope | SANA Services & Historical Record" },
      {
        property: "og:description",
        content: "A bilingual, report-based record of SANA's community services in Mashhad, with careful historical labels and privacy safeguards.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: HomePage,
});
