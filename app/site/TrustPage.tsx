import Link from "./LocalizedLink";
import type { Metadata } from "next";
import { getContent, site } from "../content";
import { trustContent, trustLinks, type TrustKey } from "../content/trust";
import { buildPageMetadata } from "../content/seo";
import { PageFrame, PageIntro } from "./shared";

export async function trustMetadata(key: TrustKey): Promise<Metadata> {
  const { lang, t } = await getContent();
  const index = lang === "ar" ? 0 : 1;
  const page = trustContent[key];
  return {
    ...buildPageMetadata({ title: page.title[index], description: page.description[index] }, {
      path: trustLinks.find((link) => link.key === key)!.href,
      lang, siteName: t.meta.siteName, locale: t.meta.ogLocale,
    }),
    ...(page.draft ? { robots: { index: false, follow: true } } : {}),
  };
}
export default async function TrustPage({ pageKey }: { pageKey: TrustKey }) {
  const { lang } = await getContent();
  const index = lang === "ar" ? 0 : 1;
  const page = trustContent[pageKey];
  const ar = lang === "ar";
  const supportPages: TrustKey[] = ["privacy", "security", "support", "data-deletion"];
  const contactEmail = supportPages.includes(pageKey) ? site.emails.support : site.emails.info;
  return <PageFrame><main id="main-content" className="pi-inner-page">
    <PageIntro eyebrow={ar ? "PRIDEA / داري" : "PRIDEA / DarAI"} title={page.title[index]} description={page.description[index]} />
    <section className="pi-page-body pi-section"><div className="pi-wrap pi-trust-layout">
      <aside className="pi-trust-nav"><h2>{ar ? "في هذه الصفحة" : "On this page"}</h2><nav aria-label={ar ? "محتويات الصفحة" : "Page contents"}>
        {page.sections.map((section, i) => <a href={`#section-${i + 1}`} key={i}>{section.title[index]}</a>)}
      </nav></aside>
      <article className="pi-trust-document">
        <p className="pi-trust-date">{ar ? "آخر تحديث: 10 أكتوبر 2026" : "Last updated: October 10, 2026"}</p>
        {page.draft && <div className="pi-trust-status"><strong>{ar ? "مسودة للمراجعة والاعتماد" : "Draft for review and approval"}</strong><p>{ar ? "هذه نسخة أولية وليست سياسة أو شروطًا نهائية معتمدة. تحتاج استكمال بيانات الهوية القانونية والمزودين والاحتفاظ وإجراءات البيانات قبل اعتمادها." : "This preliminary version is not a finalized, approved policy or set of terms. Legal identity, providers, retention and data procedures must be completed before approval."}</p></div>}
        {page.sections.map((section, i) => <section className="pi-trust-section" id={`section-${i + 1}`} key={i}><h2><span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>{section.title[index]}</h2>{section.paragraphs.map((paragraph, j) => <p key={j}>{paragraph[index]}</p>)}</section>)}
        <section className="pi-trust-contact">
          <h2>{ar ? "تواصل مع PRIDEA" : "Contact PRIDEA"}</h2>
          <p>{ar ? "للاستفسارات وطلبات الخصوصية والدعم، تواصل معنا عبر البريد أو أحد الرقمين." : "For inquiries, privacy requests and support, email us or use either phone number."}</p>
          <a href={`mailto:${contactEmail}`} dir="ltr">{contactEmail}</a>
          <a href={site.phoneHref} dir="ltr">{site.phone}</a>
          <a href={site.secondaryPhoneHref} dir="ltr">{site.secondaryPhone}</a>
          {pageKey === "data-deletion" && <a className="pi-text-link" href={`mailto:${site.emails.support}?subject=${encodeURIComponent(ar ? "طلب حذف بيانات داري" : "DarAI data deletion request")}&body=${encodeURIComponent(ar ? "اسم المؤسسة:\nبريد الحساب:\nصفتي أو صلاحية تقديم الطلب:\nالبيانات المطلوب حذفها:\n" : "Organization:\nAccount email:\nMy role or authority to request deletion:\nData to be deleted:\n")}`}>
            {ar ? "جهّز طلب الحذف بالبريد ←" : "Prepare a deletion request by email →"}
          </a>}
          <Link className="pi-text-link" href="/contact">{ar ? "صفحة التواصل ←" : "Contact page →"}</Link>
        </section>
        <nav className="pi-trust-related" aria-label={ar ? "روابط ذات صلة" : "Related pages"}>{trustLinks.filter((link) => link.key !== pageKey).map((link) => <Link key={link.key} href={link.href}>{link.label[index]}</Link>)}</nav>
      </article>
    </div></section>
  </main></PageFrame>;
}
