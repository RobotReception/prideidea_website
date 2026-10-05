import type { Metadata } from "next";
import { headers } from "next/headers";
import ar from "./ar.json";
import en from "./en.json";
import site from "./site.json";
import { type Lang } from "./lang";
import { buildPageMetadata, type PageMeta } from "./seo";

export { fill } from "./lang";

export type Dictionary = typeof ar;
export type Product = Dictionary["products"][number];
export type Service = Dictionary["services"][number];

// Typing en as Dictionary makes the build fail if en.json drifts from ar.json's shape.
const dictionaries: Record<Lang, Dictionary> = { ar, en };

export { site };

export async function getLang(): Promise<Lang> {
  return (await headers()).get("x-pi-lang") === "en" ? "en" : "ar";
}

export async function getContent() {
  const lang = await getLang();
  return { lang, dir: lang === "ar" ? "rtl" : "ltr", t: dictionaries[lang] } as const;
}

export async function pageMetadata(pick: (t: Dictionary) => PageMeta, options: { absoluteTitle?: boolean } = {}): Promise<Metadata> {
  const { t, lang } = await getContent();
  const meta = pick(t);
  return buildPageMetadata(meta, {
    path: (await headers()).get("x-pi-path") || "/", lang,
    siteName: t.meta.siteName, locale: t.meta.ogLocale, ...options,
  });
}
