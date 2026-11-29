const origin = new URL(process.env.SITE_URL || "https://prideidea.com").origin;
const userAgent = "PrideIdeaLaunchAudit/1.0 (+https://prideidea.com/)";

function decode(value = "") {
  return value.replaceAll("&amp;", "&").trim();
}

function pick(html, patterns) {
  for (const pattern of patterns) {
    const match = html.match(pattern);
    if (match) return decode(match[1]);
  }
  return "";
}

const sitemapResponse = await fetch(`${origin}/sitemap.xml`, { headers: { "user-agent": userAgent } });
if (!sitemapResponse.ok) throw new Error(`sitemap.xml returned ${sitemapResponse.status}`);
const sitemap = await sitemapResponse.text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
if (!urls.length) throw new Error("sitemap.xml contains no URLs");

const failures = [];
const internalLinks = new Set([`${origin}/robots.txt`, `${origin}/sitemap.xml`]);

for (const url of urls) {
  const response = await fetch(url, { headers: { accept: "text/html", "user-agent": userAgent } });
  const html = await response.text();
  const title = pick(html, [/<title>([^<]+)<\/title>/i]);
  const description = pick(html, [
    /<meta[^>]+name="description"[^>]+content="([^"]+)"/i,
    /<meta[^>]+content="([^"]+)"[^>]+name="description"/i,
  ]);
  const canonical = pick(html, [
    /<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i,
    /<link[^>]+href="([^"]+)"[^>]+rel="canonical"/i,
  ]);

  if (response.status !== 200) failures.push(`${url}: HTTP ${response.status}`);
  if (!title) failures.push(`${url}: missing title`);
  if (!description) failures.push(`${url}: missing meta description`);
  if (canonical !== url) failures.push(`${url}: canonical is ${canonical || "missing"}`);
  if ((html.match(/<h1\b/gi) || []).length !== 1) failures.push(`${url}: expected exactly one H1`);
  if (!/hreflang="ar"/i.test(html) || !/hreflang="en"/i.test(html)) failures.push(`${url}: missing language alternates`);
  if (!html.includes("application/ld+json")) failures.push(`${url}: missing structured data`);

  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const value = decode(match[1]);
    if (value.startsWith("/") && !value.startsWith("//")) internalLinks.add(new URL(value.split("#")[0], origin).href);
  }
}

for (const url of internalLinks) {
  const response = await fetch(url, { redirect: "manual", headers: { "user-agent": userAgent } });
  if (response.status >= 400) failures.push(`${url}: linked resource returned HTTP ${response.status}`);
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Production audit passed: ${urls.length} indexable URLs and ${internalLinks.size} internal resources checked.`);
}
