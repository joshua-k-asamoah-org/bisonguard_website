import type { MetadataRoute } from "next";
import { platforms, services } from "@/content/catalog";
import { corridorSurvey } from "@/content/case-studies";
import { site } from "@/content/site";

const pages = [
  "",
  "/services",
  ...services.map((s) => s.href),
  "/products",
  ...platforms.map((p) => p.href),
  "/approach",
  "/who-we-serve",
  ...(corridorSurvey.draft ? [] : [corridorSurvey.href]),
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
    priority: path === "" ? 1 : path.startsWith("/services") || path.startsWith("/products") ? 0.9 : 0.5,
  }));
}
