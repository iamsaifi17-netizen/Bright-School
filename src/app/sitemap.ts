import type { MetadataRoute } from "next";
import { navLinks } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://brightfuturehpr.edu.pk";
  return navLinks.map((link) => ({
    url: `${base}${link.href}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: link.href === "/" ? 1 : 0.7,
  }));
}
