import type { MetadataRoute } from "next";
import { siteOrigin } from "@/config/seo";
import { projects } from "@/content/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteOrigin) return [];
  return [
    { url: `${siteOrigin}/` },
    ...projects.map(({ slug }) => ({ url: `${siteOrigin}/projects/${slug}` })),
  ];
}
