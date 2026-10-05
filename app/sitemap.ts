import type { MetadataRoute } from "next";
import { publicPaths } from "./content/routes";
import { canonicalUrl, indexingEnabled, languageAlternates } from "./content/seo-config";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexingEnabled) return [];
  return publicPaths.flatMap((path) => (["ar", "en"] as const).map((lang) => ({
    url: canonicalUrl(path, lang),
    alternates: { languages: languageAlternates(path) },
  })));
}
