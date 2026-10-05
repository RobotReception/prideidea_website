"use client";

import Link from "next/link";
import { createContext, useContext, type ComponentProps, type ReactNode } from "react";
import { localizedPath, type Lang } from "../content/lang";

const LanguageContext = createContext<Lang>("ar");

export function LocalizedLinks({ lang, children }: { lang: Lang; children: ReactNode }) {
  return <LanguageContext.Provider value={lang}>{children}</LanguageContext.Provider>;
}

// Keep the language in every crawlable internal link, including SSR output.
export default function LocalizedLink({ href, ...props }: ComponentProps<typeof Link>) {
  const lang = useContext(LanguageContext);
  const target = typeof href === "string"
    ? localizedPath(href, lang)
    : { ...href, pathname: href.pathname ? localizedPath(href.pathname, lang) : href.pathname };
  return <Link href={target} {...props} />;
}
