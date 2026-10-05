import { ServiceGlyph } from "../site/HomePage";
import { getContent, pageMetadata } from "../content";
import { ArrowLink, CtaBand, PageFrame, PageIntro } from "../site/shared";

export const generateMetadata = () => pageMetadata((t) => t.servicesPage.meta);

export default async function ServicesPage() {
  const { t } = await getContent();
  const page = t.servicesPage;
  return <PageFrame><main id="main-content" className="pi-inner-page"><PageIntro eyebrow={page.eyebrow} title={page.title} description={page.description} />
    <section className="pi-page-body pi-section"><div className="pi-wrap"><div className="pi-service-list">{t.services.map((service, index) => <article className="pi-service-row" key={service.slug}><span className="pi-service-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><span className="pi-service-icon" aria-hidden="true"><ServiceGlyph index={index} /></span><h3>{service.name}</h3><p>{service.description}</p><ArrowLink href={`/services/${service.slug}`} label={t.ui.serviceDetails} arrow={t.ui.arrow} /></article>)}</div>
      <div className="pi-content-section"><h2>{page.processTitle}</h2><ol className="pi-steps">{page.process.map((step, i) => <li key={step}><span className="pi-step-index">0{i + 1}</span>{step}</li>)}</ol></div>
    </div></section><div className="pi-wrap"><CtaBand title={page.cta.title} button={page.cta.button} /></div></main></PageFrame>;
}
