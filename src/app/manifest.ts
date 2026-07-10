import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Bright Future Public School & College",
    short_name: "Bright Future",
    description:
      "Bright Future Public School & College, Haripur, KPK — Play Group through Intermediate.",
    start_url: "/",
    display: "standalone",
    background_color: "#F8F7F3",
    theme_color: "#0F2A4A",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
