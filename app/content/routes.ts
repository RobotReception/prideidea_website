import ar from "./ar.json";
import { trustLinks } from "./trust";
import type { Dictionary } from "./index";
import type { Lang } from "./lang";
import { trustContent } from "./trust";

export const publicPaths = [
  "/", "/about", "/contact", "/faq", "/industries", "/products", "/services", "/success-stories",
  ...trustLinks.map(({ href }) => href),
  ...ar.products.map(({ slug }) => `/products/${slug}`),
  ...ar.services.map(({ slug }) => `/services/${slug}`),
];

export function pageDetails(path: string, t: Dictionary, lang: Lang) {
  const pages = {
    "/": t.home.meta, "/about": t.about.meta, "/contact": t.contactPage.meta,
    "/faq": t.faqPage.meta, "/industries": t.industriesPage.meta,
    "/products": t.productsPage.meta, "/services": t.servicesPage.meta,
    "/success-stories": t.storiesPage.meta,
  };
  const meta = pages[path as keyof typeof pages];
  if (meta) return meta;
  const trust = trustLinks.find(({ href }) => href === path);
  if (trust) {
    const content = trustContent[trust.key];
    const i = lang === "ar" ? 0 : 1;
    return { title: content.title[i], description: content.description[i] };
  }
  const product = t.products.find(({ slug }) => path === `/products/${slug}`);
  if (product) return { title: product.pageTitle, description: product.description };
  const service = t.services.find(({ slug }) => path === `/services/${slug}`);
  if (service) return { title: service.name, description: service.description };
  return null;
}
