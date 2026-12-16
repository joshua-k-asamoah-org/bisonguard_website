import type { MetadataRoute } from "next";
import { platforms, services } from "@/content/catalog";
import { site } from "@/content/site";

const pages = [
  "",
  "/services",
  ...services.map((s) => s.href),
  "/platforms",
  ...platforms.map((p) => p.href),
  "/approach",
  "/who-we-serve",
  "/research",
  "/about",
  "/faq",
  "/contact",
  "/request-a-demo",
  "/privacy",
  "/cookies",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path.startsWith("/services") || path.startsWith("/platforms") ? 0.9 : 0.5,
  }));
}
