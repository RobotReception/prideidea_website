import type { MetadataRoute } from "next";
import { indexingEnabled, siteOrigin } from "./content/seo-config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", ...(indexingEnabled ? { allow: "/" } : { disallow: "/" }) },
    ...(indexingEnabled ? { sitemap: `${siteOrigin}/sitemap.xml` } : {}),
  };
}
