import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/site-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/services",
    "/work",
    "/vision",
    "/about",
    "/gallery",
    "/contact",
    "/faqs",
    "/blogs",
    "/policies",
  ];

  return routes.map((route) => ({
    url: `${SITE_CONFIG.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
