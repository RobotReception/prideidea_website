import type { Metadata } from "next";
import Link from "../../site/LocalizedLink";
import { notFound } from "next/navigation";
import { getContent } from "../../content";
import ar from "../../content/ar.json";
import { buildPageMetadata } from "../../content/seo";
import { BulletList, CtaBand, PageFrame, PageIntro } from "../../site/shared";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return ar.products.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { t, lang } = await getContent();
  const product = t.products.find((entry) => entry.slug === slug);
  if (!product) return { title: t.productDetail.notFound, robots: { index: false, follow: false } };
  return buildPageMetadata({ title: product.pageTitle, description: product.description }, { path: `/products/${slug}`, lang, siteName: t.meta.siteName, locale: t.meta.ogLocale });
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const { t, lang } = await getContent();
  const product = t.products.find((entry) => entry.slug === slug);
  if (!product) notFound();
  const labels = t.productDetail;
  return <PageFrame><main id="main-content" className="pi-inner-page"><PageIntro eyebrow={`${labels.eyebrowPrefix} / ${product.name}`} title={product.title} description={product.description} action={{ href: "/contact", label: product.cta }} />
    <section className="pi-page-body pi-section"><div className="pi-wrap">
      {slug === "darai" && <nav className="pi-trust-related" aria-label={lang === "ar" ? "معلومات داري" : "DarAI information"}><Link href="/integrations/whatsapp">{lang === "ar" ? "تكامل واتساب" : "WhatsApp integration"}</Link><Link href="/security">{lang === "ar" ? "الأمان وحماية البيانات" : "Security and data protection"}</Link><Link href="/support">{lang === "ar" ? "الدعم" : "Support"}</Link></nav>}
      {product.problem.length > 0 && <section className="pi-content-section"><h2>{labels.challenge}</h2><BulletList items={product.problem} /></section>}
      {product.process.length > 0 && <section className="pi-content-section"><h2>{labels.howItWorks}</h2><BulletList items={product.process} ordered /></section>}
      {product.features.length > 0 && <section className="pi-content-section"><h2>{product.featuresTitle}</h2><BulletList items={product.features} /></section>}
      {product.channels && <section className="pi-content-section is-soft"><h2>{labels.channels}</h2><p>{product.channels}</p><h2>{labels.integrations}</h2><p>{product.integrations}</p><h2>{labels.security}</h2><p>{product.security}</p><h2>{labels.deployment}</h2><p>{product.deployment}</p></section>}
      <section className="pi-content-section"><h2>{labels.audience}</h2><div className="pi-tag-row">{product.audiences.map((audience) => <span key={audience}>{audience}</span>)}</div></section>
    </div></section><div className="pi-wrap"><CtaBand title={product.ctaTitle} button={product.cta} /></div>
  </main></PageFrame>;
}
