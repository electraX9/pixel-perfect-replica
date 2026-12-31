import { createFileRoute } from "@tanstack/react-router";
import { FluxgateWebsite } from "@/components/fluxgate";

const description =
  "Fluxgate Projects is an independent, non-profit initiative in Sri Lanka, building web platforms, educational technology and experimental projects.";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fluxgate Projects — Ideas into systems." },
      { name: "description", content: description },
      { property: "og:title", content: "Fluxgate Projects — Ideas into systems." },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FluxgateWebsite,
});
