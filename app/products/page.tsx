import { ProductGlyph } from "../site/HomePage";
import Link from "../site/LocalizedLink";
import { getContent, pageMetadata } from "../content";
import { ArrowLink, CtaBand, PageFrame, PageIntro } from "../site/shared";

export const generateMetadata = () => pageMetadata((t) => t.productsPage.meta);

export default async function ProductsPage() {
  const { t } = await getContent();
  const page = t.productsPage;
  return <PageFrame><main id="main-content" className="pi-inner-page"><PageIntro eyebrow={page.eyebrow} title={page.title} description={page.description} />
    <section className="pi-page-body pi-section"><div className="pi-wrap"><div className="pi-service-links">{t.products.map((product, index) => <article className="pi-service-link pi-product-detail-card" key={product.slug}><div className="pi-inner-card-top"><span className="pi-product-row-icon"><ProductGlyph index={index} /></span><span className="pi-product-number">{String(index + 1).padStart(2, "0")}</span></div><h2><Link href={`/products/${product.slug}`}>{product.name}{product.localName && ` | ${product.localName}`}</Link></h2><p>{product.description}</p><ArrowLink href={`/products/${product.slug}`} label={t.ui.productDetails} arrow={t.ui.arrow} /></article>)}</div><div className="pi-content-section"><h2>{page.placementTitle}</h2>{page.placement.map((line) => <p key={line}>{line}</p>)}</div></div></section><div className="pi-wrap"><CtaBand title={page.cta.title} button={page.cta.button} /></div>
  </main></PageFrame>;
}
