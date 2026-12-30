import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { ui } from "@/lib/ui";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE.name,
    short_name: SITE.name,
    description: ui("en").siteDescription,
    start_url: "/",
    display: "browser",
    background_color: "#360a26",
    theme_color: "#360a26",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
