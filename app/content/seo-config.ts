import site from "./site.json";
import { localizedPath, type Lang } from "./lang";

const configuredUrl = new URL(process.env.SITE_URL || site.siteUrl);
if (!/^https?:$/.test(configuredUrl.protocol) || configuredUrl.username || configuredUrl.password || configuredUrl.pathname !== "/" || configuredUrl.search || configuredUrl.hash) {
  throw new Error("SITE_URL must be a complete website origin, such as https://prideidea.com");
}

export const siteOrigin = configuredUrl.origin;
export const indexingEnabled = process.env.SITE_INDEXING !== "disabled";
export function canonicalUrl(path: string, lang: Lang = "ar") {
  return new URL(localizedPath(path, lang), siteOrigin).href;
}

export function socialImageUrl(lang: Lang = "ar") {
  return new URL(`/brand/social-card-${lang}.jpg`, siteOrigin).href;
}

export function languageAlternates(path: string) {
  return { ar: canonicalUrl(path), en: canonicalUrl(path, "en"), "x-default": canonicalUrl(path) };
}
