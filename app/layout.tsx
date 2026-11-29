import type { Metadata } from "next";
import "./globals.css";
import "./site.css";
import { headers } from "next/headers";
import { getContent } from "./content";
import { colorVariables } from "./content/colors";
import { indexingEnabled, siteOrigin, socialImageUrl } from "./content/seo-config";
import { StructuredData } from "./site/StructuredData";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, t } = await getContent();
  const socialImage = socialImageUrl(lang);
  return {
    metadataBase: new URL(siteOrigin),
    title: { default: t.meta.siteName, template: `%s | ${t.meta.siteName}` },
    description: t.meta.description,
    applicationName: t.meta.siteName,
    keywords: t.meta.keywords,
    authors: [{ name: t.meta.siteName, url: siteOrigin }],
    creator: t.meta.siteName,
    publisher: t.meta.siteName,
    category: "technology",
    manifest: "/manifest.webmanifest",
    formatDetection: { email: false, address: false, telephone: false },
    robots: indexingEnabled
      ? { googleBot: { "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } }
      : { index: false, follow: false, googleBot: { index: false, follow: false } },
    openGraph: {
      type: "website", locale: t.meta.ogLocale, siteName: t.meta.siteName,
      title: t.meta.siteName, description: t.meta.description,
      images: [{ url: socialImage, width: 1200, height: 630, alt: t.meta.siteName }],
    },
    twitter: { card: "summary_large_image", title: t.meta.siteName, description: t.meta.description, images: [socialImage] },
    icons: {
      icon: [{ url: "/icons/icon-192.png", type: "image/png", sizes: "192x192" }],
      apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    },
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
        <link rel="preload" href="/fonts/zarid-slab/zarid-regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/zarid-slab/zarid-semibold.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <StructuredData path={path} t={t} lang={lang} />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <style dangerouslySetInnerHTML={{ __html: colorVariables }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
