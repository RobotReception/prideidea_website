import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const content = JSON.parse(await readFile(new URL("../app/content/ar.json", import.meta.url), "utf8"));
const workerUrl = new URL("../dist/server/index.js", import.meta.url);
const { default: worker } = await import(workerUrl.href);

function render(path, lang = "ar") {
  const localPath = lang === "en" ? `/en${path === "/" ? "" : path}` : path;
  return worker.fetch(
    new Request(`http://localhost${localPath}`, {
      headers: { accept: "text/html", cookie: `pi-lang=${lang === "ar" ? "en" : "ar"}` },
    }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

const routes = [
  "/", "/about", "/contact", "/faq", "/industries", "/privacy", "/terms",
  "/security", "/support", "/data-deletion", "/integrations/whatsapp",
  "/products", "/services", "/success-stories",
  ...content.products.map(({ slug }) => `/products/${slug}`),
  ...content.services.map(({ slug }) => `/services/${slug}`),
];

test("all public pages render in Arabic and English", async () => {
  for (const lang of ["ar", "en"]) {
    for (const route of routes) {
      const response = await render(route, lang);
      assert.equal(response.status, 200, `${lang} ${route}`);
      assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i, `${lang} ${route}`);
      const html = await response.text();
      assert.match(html, new RegExp(`<html lang="${lang}"`), `${lang} ${route}`);
      assert.match(html, /<main id="main-content"/, `${lang} ${route}`);
      const canonical = `https://prideidea.com${lang === "en" ? "/en" : ""}${route === "/" ? lang === "en" ? "" : "/" : route}`;
      assert.match(html, new RegExp(`<link rel="canonical" href="${canonical.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"`), `${lang} ${route}`);
      assert.match(html, /hreflang="ar"/i, `${lang} ${route}`);
      assert.match(html, /hreflang="en"/i, `${lang} ${route}`);
      assert.doesNotMatch(html, /Internal Server Error/, `${lang} ${route}`);
    }
  }
});

test("public language routes expose structured data and consistent navigation", async () => {
  const html = await (await render("/products/darai", "en")).text();
  assert.match(html, /href="\/en\/contact"/);
  assert.match(html, /href="\/en\/products"/);
  const scripts = [...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)];
  assert.equal(scripts.length, 1);
  const graph = JSON.parse(scripts[0][1])["@graph"];
  assert.ok(graph.some((item) => item["@type"] === "Organization" && item.identifier.value === "1009422"));
  assert.ok(graph.some((item) => item["@type"] === "BreadcrumbList"));
  assert.ok(graph.some((item) => item["@type"] === "SoftwareApplication" && item.name === "DarAI"));

  const redirect = await render("/ar/about");
  assert.equal(redirect.status, 308);
  assert.equal(new URL(redirect.headers.get("location")).pathname, "/about");
});

test("sitemap and robots expose each public language URL", async () => {
  const sitemapResponse = await render("/sitemap.xml");
  assert.equal(sitemapResponse.status, 200);
  const sitemap = await sitemapResponse.text();
  assert.match(sitemap, /<loc>https:\/\/prideidea\.com\/products\/darai<\/loc>/);
  assert.match(sitemap, /<loc>https:\/\/prideidea\.com\/en\/products\/darai<\/loc>/);
  assert.match(sitemap, /hreflang="en" href="https:\/\/prideidea\.com\/en\/products\/darai"/);
  assert.equal((sitemap.match(/<loc>/g) || []).length, routes.length * 2);

  const robotsResponse = await render("/robots.txt");
  assert.equal(robotsResponse.status, 200);
  const robots = await robotsResponse.text();
  assert.match(robots, /Allow: \/\s/);
  assert.match(robots, /Sitemap: https:\/\/prideidea\.com\/sitemap\.xml/);
});

test("query variants point to a clean canonical URL and missing products are not indexable", async () => {
  const queryHtml = await (await render("/about?utm_source=campaign", "en")).text();
  assert.match(queryHtml, /<link rel="canonical" href="https:\/\/prideidea\.com\/en\/about"/);
  assert.doesNotMatch(queryHtml, /<link rel="canonical"[^>]*utm_source/);

  const missing = await render("/products/does-not-exist", "en");
  assert.equal(missing.status, 404);
  const missingHtml = await missing.text();
  assert.match(missingHtml, /<meta[^>]*(?:name="robots"[^>]*content="noindex"|content="noindex"[^>]*name="robots")/);
  assert.doesNotMatch(missingHtml, /<meta name="robots" content="index/);
});

test("contact page offers both WhatsApp numbers and explains final sending", async () => {
  const response = await render("/contact");
  const html = await response.text();
  assert.match(html, /967775451608/);
  assert.match(html, /967773989264/);
  assert.match(html, /افتح الرسالة في واتساب/);
  assert.match(html, /اضغط إرسال داخل واتساب/);
});

test("legal pages show verified operator details and current practices in both languages", async () => {
  for (const lang of ["ar", "en"]) {
    for (const route of ["/privacy", "/terms"]) {
      const html = await (await render(route, lang)).text();
      assert.match(html, /1009422/, `${lang} ${route}`);
      assert.match(html, /20006300/, `${lang} ${route}`);
      assert.match(html, /Google/, `${lang} ${route}`);
      assert.match(html, /OpenAI/, `${lang} ${route}`);
      assert.doesNotMatch(html, /مسودة للمراجعة والاعتماد|Draft for review and approval|noindex/, `${lang} ${route}`);
    }
    const privacy = await (await render("/privacy", lang)).text();
    assert.match(privacy, /Contabo/);
    assert.match(privacy, /24/);
    assert.match(privacy, lang === "ar" ? /النسخ الاحتياطية/ : /backups/);
    const deletion = await (await render("/data-deletion", lang)).text();
    assert.match(deletion, /mailto:pridea2025@gmail.com\?subject=/);
    assert.match(deletion, /tel:\+967775451608/);
    assert.match(deletion, /tel:\+967773989264/);
    assert.match(deletion, lang === "ar" ? /لا يعني.*الحذف اكتمل/ : /does not mean.*deletion completed/);
  }
});
