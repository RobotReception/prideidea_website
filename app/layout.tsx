import type { Metadata } from "next";
import "./globals.css";
import "./site.css";
import { headers } from "next/headers";
import { getContent } from "./content";
import { colorVariables } from "./content/colors";
import { indexingEnabled, siteOrigin } from "./content/seo-config";
import { StructuredData } from "./site/StructuredData";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getContent();
  return {
    metadataBase: new URL(siteOrigin),
    title: { default: t.meta.siteName, template: `%s | ${t.meta.siteName}` },
    description: t.meta.description,
    applicationName: t.meta.siteName,
    robots: indexingEnabled
      ? { googleBot: { "max-image-preview": "large", "max-snippet": -1 } }
      : { index: false, follow: false, googleBot: { index: false, follow: false } },
    openGraph: { type: "website", locale: t.meta.ogLocale, siteName: t.meta.siteName, title: t.meta.siteName, description: t.meta.description },
    icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/brand/mark-square.png", type: "image/png" }], apple: "/brand/mark-square.png" },
    verification: {
      ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
      ...(process.env.BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } } : {}),
    },
  };
}

// Runs before first paint so the stored or system theme never flashes the wrong palette.
const themeScript = `try{var t=localStorage.getItem("pi-theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.setAttribute("data-theme",t)}catch(e){}`;

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { lang, dir, t } = await getContent();
  const path = (await headers()).get("x-pi-path") || "/";
  return (
    <html lang={lang} dir={dir} suppressHydrationWarning>
      <head>
        <StructuredData path={path} t={t} lang={lang} />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <style dangerouslySetInnerHTML={{ __html: colorVariables }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
