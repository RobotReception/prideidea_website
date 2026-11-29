import { readFile, writeFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const ar = JSON.parse(await readFile(new URL("app/content/ar.json", root), "utf8"));
const site = JSON.parse(await readFile(new URL("app/content/site.json", root), "utf8"));

const origin = new URL(process.env.SITE_URL || site.siteUrl).origin;
const fixedPaths = [
  "/", "/about", "/contact", "/faq", "/industries", "/products", "/services", "/success-stories",
  "/privacy", "/terms", "/data-deletion", "/security", "/support", "/integrations/whatsapp",
];
const publicPaths = [
  ...fixedPaths,
  ...ar.products.map(({ slug }) => `/products/${slug}`),
  ...ar.services.map(({ slug }) => `/services/${slug}`),
];
const lastModified = new Date(site.lastModified).toISOString();
const escapeXml = (value) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const absolute = (path, lang) => `${origin}${lang === "en" ? `/en${path === "/" ? "" : path}` : path}`;

const entries = publicPaths.flatMap((path) => ["ar", "en"].map((lang) => {
  return [
    "  <url>",
    `    <loc>${escapeXml(absolute(path, lang))}</loc>`,
    `    <lastmod>${lastModified}</lastmod>`,
    "  </url>",
  ].join("\n");
}));

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...entries,
  "</urlset>",
  "",
].join("\n");

await writeFile(new URL("public/sitemap.xml", root), xml, "utf8");
console.log(`Generated sitemap.xml with ${entries.length} URLs`);
