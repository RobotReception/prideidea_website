import { BrandIcon } from "../site/BrandIcon";
import { getContent, pageMetadata } from "../content";
import { ContentText, CtaBand, PageFrame, PageIntro } from "../site/shared";

export const generateMetadata = () => pageMetadata((t) => t.about.meta);


export default async function AboutPage() {
  const { lang, t: { about } } = await getContent();
  const milestones = [
    { year: "2023", title: lang === "ar" ? "من صنعاء بدأت الفكرة" : "The idea began in Sana’a" },
    { year: "2024", title: lang === "ar" ? "تسجيل الاسم التجاري — 28 ديسمبر" : "Trade name registered — December 28" },
  ];
  return <PageFrame><main id="main-content" className="pi-inner-page pi-about-page">
    <PageIntro eyebrow={about.eyebrow} title={about.title} description={about.description} />
    <section id="our-story" className="pi-section pi-about-narrative"><div className="pi-wrap">
      <div className="pi-about-timeline">
        <strong>{lang === "ar" ? "فكرة. رؤية. أثر." : "Idea. Vision. Impact."}</strong>
        <div className="pi-about-timeline-events">{milestones.map((item) => <div className="pi-about-timeline-event" key={item.year}><bdi>{item.year}</bdi><span>{item.title}</span></div>)}</div>
      </div>
      <div className="pi-about-narrative-layout">
        <div className="pi-about-section-label"><span aria-hidden="true">01</span><h2>{about.story.title}</h2></div>
        <div className="pi-about-narrative-copy">{about.story.paragraphs.map((paragraph, index) => <p className={index === 0 ? "pi-about-narrative-lead" : undefined} key={paragraph}>{paragraph}</p>)}</div>
      </div>
      <div className="pi-about-pillars">
        {[{ ...about.vision, kind: "vision" as const }, { ...about.mission, kind: "mission" as const }].map((item, index) => <article className="pi-about-pillar" key={item.kind}>
          <div className="pi-about-pillar-top"><span className="pi-about-pillar-icon"><BrandIcon kind={item.kind} /></span><span className="pi-about-pillar-number" aria-hidden="true">0{index + 2}</span></div>
          <h3>{item.title}</h3><p>{item.text}</p>
        </article>)}
      </div>
    </div></section>
    <section className="pi-section pi-about-values"><div className="pi-wrap">
      <div className="pi-about-section-label"><span aria-hidden="true">04</span><h2>{about.values.title}</h2></div>
      <div className="pi-about-values-grid">{about.values.items.map((item, index) => {
        const split = item.indexOf(":");
        return <article className="pi-about-value" key={item}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><h3>{split < 0 ? item : item.slice(0, split)}</h3>{split >= 0 && <p>{item.slice(split + 1).trim()}</p>}</article>;
      })}</div>
    </div></section>
    <section className="pi-section pi-about-capacity"><div className="pi-wrap pi-about-capacity-layout">
      <div className="pi-about-section-label"><span aria-hidden="true">05</span><h2>{about.capacity.title}</h2></div>
      <div><p>{about.capacity.text}</p><ul>{about.capacity.items.map(item => <li key={item}><ContentText text={item} /></li>)}</ul></div>
    </div></section>
    <div className="pi-wrap pi-about-cta"><CtaBand title={about.cta.title} button={about.cta.button} /></div>
  </main></PageFrame>;
}
