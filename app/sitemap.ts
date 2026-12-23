import type { MetadataRoute } from "next";
import { BLOG_ARTICLES, SERVICES, SITE_URL } from "@/lib/mujiza-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes: { path: string; changeFrequency: "weekly" | "monthly"; priority: number }[] = [
    { path: "", changeFrequency: "weekly", priority: 1.0 },
    { path: "/services", changeFrequency: "monthly", priority: 0.9 },
    { path: "/work", changeFrequency: "monthly", priority: 0.85 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.85 },
    { path: "/about", changeFrequency: "monthly", priority: 0.8 },
    { path: "/vision", changeFrequency: "monthly", priority: 0.75 },
    { path: "/blogs", changeFrequency: "weekly", priority: 0.8 },
    { path: "/faqs", changeFrequency: "monthly", priority: 0.75 },
    { path: "/gallery", changeFrequency: "monthly", priority: 0.7 },
    { path: "/policies", changeFrequency: "monthly", priority: 0.4 },
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  for (const svc of SERVICES) {
    entries.push({
      url: `${SITE_URL}/services/${svc.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    });
  }

  for (const post of BLOG_ARTICLES) {
    entries.push({
      url: `${SITE_URL}/blogs/${post.slug}`,
      lastModified: new Date(post.publishedAt),
      changeFrequency: "monthly",
      priority: 0.75,
    });
  }

  return entries;
}
