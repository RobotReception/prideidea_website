import type { Metadata } from "next";
import type { Lang } from "./lang";
import { canonicalUrl, languageAlternates } from "./seo-config";

export type PageMeta = { title: string; description: string; ogDescription?: string };

export function buildPageMetadata(meta: PageMeta, options: { path: string; lang: Lang; siteName: string; locale: string; absoluteTitle?: boolean }): Metadata {
  const title = options.absoluteTitle ? meta.title : `${meta.title} | ${options.siteName}`;
  return {
    title: options.absoluteTitle ? { absolute: meta.title } : meta.title,
    description: meta.description,
    alternates: { canonical: canonicalUrl(options.path, options.lang), languages: languageAlternates(options.path) },
    openGraph: {
      title, description: meta.ogDescription || meta.description,
      url: canonicalUrl(options.path, options.lang), siteName: options.siteName,
      locale: options.locale, alternateLocale: options.lang === "ar" ? ["en_US"] : ["ar_YE"], type: "website",
    },
    twitter: { card: "summary", title, description: meta.ogDescription || meta.description },
  };
}
