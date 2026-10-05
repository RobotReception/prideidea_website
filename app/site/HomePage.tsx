import Link from "./LocalizedLink";
import { BrandIcon } from "./BrandIcon";
import { getContent } from "../content";
import { ArrowLink, CtaBand, PageFrame, SectionHeading } from "./shared";
import { HeroAtmosphere } from "./HeroAtmosphere";

export function ServiceGlyph({ index }: { index: number }) {
  const kinds = ["ai", "workflow", "integration", "custom", "training"] as const;
  return <BrandIcon kind={kinds[index] ?? "ai"} />;
}

export function ProductGlyph({ index }: { index: number }) {
  const kinds = ["chat", "screening", "identity", "ticket"] as const;
  return <BrandIcon kind={kinds[index] ?? "chat"} />;
}
export default async function HomePage() {
  const { t } = await getContent();
  const { hero, about, services, products, why, cta } = t.home;
  return <PageFrame>
    <main id="main-content" className="pi-home-page">
      <section className="pi-home-hero">
        <HeroAtmosphere />
        <div className="pi-hero-inner">
          <div className="pi-hero-copy">
            <p className="pi-hero-badge"><i /> {hero.badge}</p>
            <h1><span className="pi-hero-title-line">{hero.title}</span><span>{hero.titleAccent}</span></h1>
            <p className="pi-hero-lead">{hero.lead}</p>
            <div className="pi-hero-actions"><Link className="pi-button" href="/contact">{hero.primaryCta} <span aria-hidden="true">{t.ui.heroArrow}</span></Link><Link className="pi-button pi-button-outline" href="/services">{hero.secondaryCta}</Link></div>
            <div className="pi-hero-proof">{hero.proof.map((item) => <span key={item}>{item}</span>)}</div>
            <section className="pi-hero-highlights" aria-label={hero.highlightsLabel}>
              <div className="pi-hero-highlights-grid">
                {hero.highlights.map((item, index) => <article className="pi-hero-highlight" key={item.title}>
                  <span className="pi-hero-highlight-index" aria-hidden="true">0{index + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>)}
              </div>
            </section>
          </div>
        </div>
      </section>

      <section className="pi-section pi-about-strip"><div className="pi-wrap">
        <div className="pi-about-showcase">
          <div className="pi-about-heading"><SectionHeading eyebrow={about.eyebrow} title={about.title} /></div>
          <div className="pi-about-copy">
            <p>{about.text}</p>
            <ArrowLink href="/about" label={about.link} arrow={t.ui.arrow} />
          </div>
        </div>
      </div></section>

      <section className="pi-section pi-services-showcase"><div className="pi-wrap">
        <div className="pi-services-intro"><SectionHeading eyebrow={services.eyebrow} title={services.title} /><p>{services.description}</p></div>
        <div className="pi-service-list">{t.services.map((service, index) => <article className="pi-service-row" key={service.slug}>
          <span className="pi-service-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          <span className="pi-service-icon" aria-hidden="true"><ServiceGlyph index={index} /></span>
          <h3>{service.name}</h3><p>{service.description}</p><ArrowLink href={`/services/${service.slug}`} label={t.ui.serviceDetails} arrow={t.ui.arrow} />
        </article>)}</div>
      </div></section>

      <section className="pi-section pi-products-showcase"><div className="pi-wrap">
        <div className="pi-products-header">
          <SectionHeading eyebrow={products.eyebrow} title={products.title} description={products.description} />
          <ArrowLink href="/products" label={t.ui.allProducts} arrow={t.ui.arrow} />
        </div>
        <div className="pi-portfolio-grid">
          {t.products.map((product, index) => <article className={`pi-portfolio-card pi-portfolio-card-${index + 1}`} key={product.slug}>
            <Link className="pi-portfolio-link" href={`/products/${product.slug}`}>
              <div className="pi-portfolio-art" aria-hidden="true">
                <span className="pi-portfolio-art-ring" />
                <span className="pi-portfolio-art-icon"><ProductGlyph index={index} /></span>
                <span className="pi-portfolio-art-detail"><i /><i /><i /></span>
                <span className="pi-portfolio-art-caption">PRIDEA <b>{String(index + 1).padStart(2, "0")}</b></span>
              </div>
              <div className="pi-portfolio-content">
                <span className="pi-portfolio-number" aria-hidden="true">{String(index + 1).padStart(2, "0")} / {String(t.products.length).padStart(2, "0")}</span>
                <div className="pi-portfolio-copy"><h3>{product.name}{product.localName && <span> | {product.localName}</span>}</h3><p>{product.description}</p></div>
                <span className="pi-portfolio-cta">{t.ui.discoverProduct}<span aria-hidden="true">{t.ui.arrow}</span></span>
              </div>
            </Link>
          </article>)}
        </div>
      </div></section>

      <section className="pi-section pi-why-showcase"><div className="pi-wrap pi-why-layout">
        <SectionHeading eyebrow={why.eyebrow} title={why.title} />
        <ul className="pi-why-list">{why.reasons.map((reason, index) => <li key={reason.title}><span className="pi-why-index" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><strong>{reason.title}</strong><span>{reason.text}</span></li>)}</ul>
      </div></section>

      <div className="pi-home-closeout">
        <div className="pi-wrap pi-home-cta"><CtaBand title={cta.title} description={cta.description} button={cta.button} /></div>
        <div className="pi-home-motto" aria-label={t.home.mottoAria}><span>{t.footer.motto}</span><i>·</i><bdi>{t.footer.mottoSecondary}</bdi></div>
      </div>
    </main>
  </PageFrame>;
}
