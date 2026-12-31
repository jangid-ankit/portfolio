import type { MetadataRoute } from "next";
import { portfolio } from "../lib/portfolio";
import { siteUrl } from "../lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];
  return ["/", ...portfolio.map(({ slug }) => `/work/${slug}`)].map(path => ({
    url: new URL(path, siteUrl).href,
  }));
}
