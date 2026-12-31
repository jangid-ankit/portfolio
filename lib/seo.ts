import { portfolio } from "./portfolio";
import type { Metadata } from "next";

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const configuredUrl = process.env.NEXT_PUBLIC_WEBSITE_URL ||
  (productionHost && `https://${productionHost}`) ||
  (process.env.NODE_ENV === "development" && "http://localhost:3000");

export const siteUrl = configuredUrl ? new URL(configuredUrl) : undefined;
export const author = "Ankit Jangid";

export function pageMetadata(
  title: string,
  description: string,
  slug?: string,
  updated?: string,
): Metadata {
  const path = slug ? `/work/${slug}` : "/";
  const url = siteUrl && new URL(path, siteUrl);
  const images = siteUrl ? [{
    url: new URL(`/share/${portfolio.some(item => item.slug === slug) ? slug : "home"}`, siteUrl),
    width: 1200,
    height: 630,
    alt: title,
  }] : undefined;
  return {
    title,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      title, description, url, images, siteName: author, locale: "en_US",
      ...(slug
        ? { type: "article", authors: [author], modifiedTime: updated }
        : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
