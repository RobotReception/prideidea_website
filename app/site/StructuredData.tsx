import type { Dictionary } from "../content";
import type { Lang } from "../content/lang";
import { pageDetails, publicPaths } from "../content/routes";
import { canonicalUrl, siteOrigin, socialImageUrl } from "../content/seo-config";
import site from "../content/site.json";

function breadcrumbPaths(path: string) {
  const parts = path.split("/").filter(Boolean);
  if (!parts.length) return [];
  const parents = parts.length > 1 ? [`/${parts[0]}`] : [];
  return ["/", ...parents.filter((parent) => publicPaths.includes(parent)), path];
}

export function StructuredData({ path, t, lang }: { path: string; t: Dictionary; lang: Lang }) {
  const details = pageDetails(path, t, lang);
  if (!details) return null;

  const orgId = `${siteOrigin}/#organization`;
  const websiteId = `${siteOrigin}/#website`;
  const pageUrl = canonicalUrl(path, lang);
  const socialImage = socialImageUrl(lang);
  const organization = {
    "@type": "Organization", "@id": orgId,
    name: lang === "ar" ? "برايد آيديا لأنظمة الذكاء الاصطناعي" : "Pride Idea Artificial Intelligence Systems",
    legalName: lang === "ar" ? "برايد آيديا لأنظمة الذكاء الاصطناعي" : "Pride Idea Artificial Intelligence Systems",
    alternateName: lang === "ar" ? "PRIDEA" : "برايد آيديا لأنظمة الذكاء الاصطناعي",
    url: siteOrigin,
    description: t.meta.description,
    foundingDate: "2024",
    logo: { "@type": "ImageObject", url: `${siteOrigin}/icons/icon-512.png`, width: 512, height: 512 },
    image: socialImage,
    sameAs: site.socialLinks.map(({ url }) => url),
    email: site.emails.info,
    contactPoint: [
      ...[site.phone, site.secondaryPhone].map((telephone) => ({
        "@type": "ContactPoint", contactType: "customer support", telephone, email: site.emails.support,
        availableLanguage: ["Arabic", "English"], areaServed: "YE",
      })),
      {
        "@type": "ContactPoint", contactType: "sales", email: site.emails.sales,
        availableLanguage: ["Arabic", "English"], areaServed: "YE",
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: lang === "ar" ? site.address.streetAr : site.address.streetEn,
      addressLocality: lang === "ar" ? site.address.cityAr : site.address.cityEn,
      addressCountry: "YE",
    },
    areaServed: { "@type": "Country", name: lang === "ar" ? "اليمن" : "Yemen" },
    identifier: { "@type": "PropertyValue", propertyID: "Commercial registration number", value: "1009422" },
  };
  const website = {
    "@type": "WebSite", "@id": websiteId, url: siteOrigin,
    name: lang === "ar" ? "برايد آيديا" : "Pride Idea",
    alternateName: ["Pride Idea", "PRIDEA", "برايد آيديا"],
    inLanguage: ["ar", "en"], publisher: { "@id": orgId },
  };
  const type = path === "/about" ? "AboutPage" : path === "/contact" ? "ContactPage" : ["/products", "/services", "/industries", "/success-stories"].includes(path) ? "CollectionPage" : "WebPage";
  const webpage = {
    "@type": type, "@id": `${pageUrl}#webpage`, url: pageUrl,
    name: details.title, description: details.description,
    inLanguage: lang, isPartOf: { "@id": websiteId }, about: { "@id": orgId },
    primaryImageOfPage: { "@type": "ImageObject", url: socialImage, width: 1200, height: 630 },
  };
  const graph: Record<string, unknown>[] = [organization, website, webpage];

  const breadcrumbs = breadcrumbPaths(path);
  if (breadcrumbs.length > 1) graph.push({
    "@type": "BreadcrumbList", "@id": `${pageUrl}#breadcrumbs`,
    itemListElement: breadcrumbs.map((entry, index) => ({
      "@type": "ListItem", position: index + 1,
      name: pageDetails(entry, t, lang)?.title || t.meta.siteName,
      item: canonicalUrl(entry, lang),
    })),
  });

  const product = t.products.find(({ slug }) => path === `/products/${slug}`);
  if (product) graph.push({
    "@type": "SoftwareApplication", "@id": `${pageUrl}#product`,
    name: product.name, description: product.description, url: pageUrl,
    applicationCategory: "BusinessApplication", operatingSystem: "Web",
    provider: { "@id": orgId }, inLanguage: lang,
  });
  const service = t.services.find(({ slug }) => path === `/services/${slug}`);
  if (service) graph.push({
    "@type": "Service", "@id": `${pageUrl}#service`,
    name: service.name, description: service.description, url: pageUrl,
    serviceType: service.name, provider: { "@id": orgId },
  });
  if (path === "/products" || path === "/services") {
    const entries = path === "/products" ? t.products : t.services;
    graph.push({
      "@type": "ItemList", "@id": `${pageUrl}#items`,
      itemListElement: entries.map((entry, index) => ({
        "@type": "ListItem", position: index + 1,
        name: entry.name, url: canonicalUrl(`${path}/${entry.slug}`, lang),
      })),
    });
  }
  if (path === "/faq") graph.push({
    "@type": "FAQPage", "@id": `${pageUrl}#faq`, url: pageUrl, inLanguage: lang,
    mainEntity: t.faq.map((item) => ({
      "@type": "Question", name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  });

  // Never allow content to terminate the JSON script element.
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
