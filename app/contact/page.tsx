import { getContent, pageMetadata, site } from "../content";
import ContactForm from "../site/ContactForm";
import { PageFrame, PageIntro } from "../site/shared";

function ContactIcon({ kind }: { kind: "phone" | "chat" | "mail" | "pin" }) {
  const paths = {
    phone: <path d="M7.5 3.5H5.2A1.7 1.7 0 0 0 3.5 5.2c0 8.4 6.9 15.3 15.3 15.3a1.7 1.7 0 0 0 1.7-1.7v-2.3l-4.4-1.8-2.1 2.1a15.2 15.2 0 0 1-6.8-6.8l2.1-2.1-1.8-4.4Z" />,
    chat: <><path d="M20.5 11.5a8.5 8.5 0 0 1-8.5 8.5 9 9 0 0 1-3.6-.8L4 20l.8-4.4a8.5 8.5 0 1 1 15.7-4.1Z" /><path d="M9 11.5h6" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></>,
    pin: <><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[kind]}</svg>;
}

export const generateMetadata = () => pageMetadata((t) => t.contactPage.meta);

export default async function ContactPage() {
  const { t } = await getContent();
  const page = t.contactPage;
  return <PageFrame><main id="main-content" className="pi-inner-page pi-contact-page"><PageIntro eyebrow={page.eyebrow} title={page.title} description={page.description} />
    <section className="pi-page-body pi-section"><div className="pi-wrap pi-contact-layout"><aside className="pi-contact-info"><span className="pi-contact-info-kicker">{page.infoKicker}</span><h2>{page.infoTitle}</h2><p>{page.infoText}</p><div className="pi-contact-methods"><a className="pi-contact-method" href={site.phoneHref}><span className="pi-contact-method-icon"><ContactIcon kind="phone" /></span><span><small>{page.phoneLabel} 1</small><b dir="ltr">{site.phone}</b></span></a><a className="pi-contact-method" href={site.secondaryPhoneHref}><span className="pi-contact-method-icon"><ContactIcon kind="phone" /></span><span><small>{page.phoneLabel} 2</small><b dir="ltr">{site.secondaryPhone}</b></span></a><a className="pi-contact-method" href={site.whatsappHref} target="_blank" rel="noreferrer"><span className="pi-contact-method-icon"><ContactIcon kind="chat" /></span><span><small>{page.whatsapp} 1</small><b dir="ltr">{site.phone}</b></span></a><a className="pi-contact-method" href={site.secondaryWhatsappHref} target="_blank" rel="noreferrer"><span className="pi-contact-method-icon"><ContactIcon kind="chat" /></span><span><small>{page.whatsapp} 2</small><b dir="ltr">{site.secondaryPhone}</b></span></a>{[
      [page.emailLabel, site.emails.info],
      [page.salesEmailLabel, site.emails.sales],
      [page.supportEmailLabel, site.emails.support],
    ].map(([label, email]) => <a className="pi-contact-method" href={`mailto:${email}`} key={email}><span className="pi-contact-method-icon"><ContactIcon kind="mail" /></span><span><small>{label}</small><b dir="ltr">{email}</b></span></a>)}<div className="pi-contact-method"><span className="pi-contact-method-icon"><ContactIcon kind="pin" /></span><span><small>{page.locationLabel}</small><b>{t.footer.location}</b></span></div></div><span className="pi-contact-handle">{site.handle}</span></aside><ContactForm t={t.contactForm} recipients={[{ number: site.phone, href: site.whatsappHref }, { number: site.secondaryPhone, href: site.secondaryWhatsappHref }]} /></div></section>
  </main></PageFrame>;
}
