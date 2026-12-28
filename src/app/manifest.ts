import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { asset } from "@/lib/asset";

// Needed for the static GitHub Pages export.
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    description: site.description,
    start_url: asset("/"),
    display: "standalone",
    background_color: "#f4f7f6",
    theme_color: "#0f4c49",
    icons: [{ src: asset("/brand/emblem.png"), sizes: "320x320", type: "image/png" }],
  };
}
