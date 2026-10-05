import { getContent, pageMetadata } from "../content";
import { CtaBand, PageFrame, PageIntro } from "../site/shared";

export const generateMetadata = () => pageMetadata((t) => t.industriesPage.meta);

export default async function IndustriesPage() {
  const { t } = await getContent();
  const page = t.industriesPage;
  return <PageFrame><main id="main-content" className="pi-inner-page"><PageIntro eyebrow={page.eyebrow} title={page.title} description={page.description} />
    <section className="pi-page-body pi-section"><div className="pi-wrap"><div className="pi-inner-card-grid">{t.sectors.map((sector, index) => <article className="pi-inner-panel" key={sector.name}><div className="pi-inner-card-top"><h2>{sector.name}</h2><span className="pi-product-number">{String(index + 1).padStart(2, "0")}</span></div><dl className="pi-sector-facts"><dt>{page.columns[1]}</dt><dd>{sector.challenge}</dd><dt>{page.columns[2]}</dt><dd>{sector.solution}</dd><dt>{page.columns[3]}</dt><dd>{sector.offers}</dd></dl></article>)}</div></div></section>
    <div className="pi-wrap"><CtaBand title={page.cta.title} button={page.cta.button} /></div>
  </main></PageFrame>;
}
