import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "../components/home-page";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "From the Streets, With Hope | SANA Services & Historical Record" },
      {
        name: "description",
        content:
          "Explore SANA's documented food, medical, shelter, recovery, marriage and financial-support history in English and Persian, with a clearly separate personal request.",
      },
      { property: "og:title", content: "From the Streets, With Hope | SANA Services & Historical Record" },
      {
        property: "og:description",
        content: "A bilingual, report-based record of SANA's community services in Mashhad, with careful historical labels and privacy safeguards.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://many-paths-one-help.lovable.app/" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://many-paths-one-help.lovable.app/" }],
  }),
  component: HomePage,
});
