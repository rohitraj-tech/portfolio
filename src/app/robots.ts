import type { MetadataRoute } from "next";
import { siteOrigin } from "@/config/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: siteOrigin ? `${siteOrigin}/sitemap.xml` : undefined,
  };
}
