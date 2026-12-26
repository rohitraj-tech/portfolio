import type { Metadata } from "next";
import { siteConfig } from "./site";

function getOrigin() {
  const value = process.env.SITE_URL?.trim();
  if (!value) return undefined;
  const url = new URL(value);
  if (url.protocol !== "https:" || url.href !== `${url.origin}/` || url.username || url.password) {
    throw new Error("SITE_URL must be a public HTTPS origin without credentials, path, query or fragment.");
  }
  return url.origin;
}

export const siteOrigin = getOrigin();

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = siteOrigin && new URL(path, siteOrigin).href;
  return {
    title,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      type: "website",
      title,
      description,
      siteName: siteConfig.title,
      url,
      images: siteOrigin ? [{
        url: `${siteOrigin}/social-card`,
        width: 1200,
        height: 630,
        alt: "Rohit Raj, Software Developer",
      }] : undefined,
    },
  };
}
