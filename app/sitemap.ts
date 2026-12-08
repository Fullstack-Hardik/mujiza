import type { MetadataRoute } from "next";
import { BLOG_ARTICLES, SERVICES } from "@/lib/mujiza-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://mujizadesigns.ae";
  const staticRoutes = [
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

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));

  for (const svc of SERVICES) {
    entries.push({
      url: `${baseUrl}/services/${svc.slug}`,
      changeFrequency: "monthly",
      priority: 0.75,
    });
  }

  for (const post of BLOG_ARTICLES) {
    entries.push({
      url: `${baseUrl}/blogs/${post.slug}`,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  return entries;
}
