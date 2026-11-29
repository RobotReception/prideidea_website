"use client";

import { FormEvent, useState } from "react";
import type { Dictionary } from "../content";
import { fill } from "../content/lang";

export default function ContactForm({ t, recipients }: { t: Dictionary["contactForm"]; recipients: { number: string; href: string }[] }) {
  const [error, setError] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) {
      setError(t.error);
      return;
    }
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "");
    const recipient = recipients.find((item) => item.href === value("recipient"));
    if (!recipient) { setError(t.error); return; }
    const subject = fill(t.messageTitle, { name: value("name"), organization: value("organization") });
    const message = [
      `*${subject}*`, "",
      `${t.name}: ${value("name")}`,
      `${t.organization}: ${value("organization")}`,
      `${t.role}: ${value("role")}`,
      `${t.email}: ${value("email")}`,
      `${t.phone}: ${value("phone")}`,
      `${t.sector}: ${value("sector")}`,
      `${t.interest}: ${value("interest")}`,
      "", t.messageLabel, value("message"),
    ].join("\n");
    setError("");
    window.open(`${recipient.href}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }
  return <form className="pi-contact-form" onSubmit={submit} noValidate>
    <div className="pi-contact-form-heading"><span className="pi-contact-form-kicker">{t.formKicker}</span><h2>{t.formTitle}</h2><p>{t.formIntro}</p></div>
    <div className="pi-form-grid">
      <label>{t.name}<input name="name" autoComplete="name" required minLength={2} placeholder={t.namePlaceholder} /></label>
      <label>{t.organization}<input name="organization" autoComplete="organization" required placeholder={t.organizationPlaceholder} /></label>
      <label>{t.role}<input name="role" autoComplete="organization-title" required placeholder={t.rolePlaceholder} /></label>
      <label>{t.email}<input name="email" type="email" autoComplete="email" required placeholder={t.emailPlaceholder} dir="ltr" /></label>
      <label>{t.phone}<input name="phone" type="tel" autoComplete="tel" required minLength={7} placeholder={t.phonePlaceholder} dir="ltr" /></label>
      <label>{t.sector}<select name="sector" required defaultValue=""><option value="" disabled>{t.sectorPlaceholder}</option>{t.sectors.map((sector) => <option key={sector}>{sector}</option>)}</select></label>
      <label>{t.interest}<select name="interest" required defaultValue=""><option value="" disabled>{t.interestPlaceholder}</option>{t.interests.map((item) => <option key={item}>{item}</option>)}</select></label>
      <label className="pi-form-wide">{t.recipient}<select name="recipient" required defaultValue={recipients[0]?.href}>{recipients.map((item) => <option key={item.href} value={item.href}>{item.number}</option>)}</select></label>
      <label className="pi-form-wide">{t.message}<textarea name="message" required minLength={10} rows={5} placeholder={t.messagePlaceholder} /></label>
    </div>
    {error && <p className="pi-form-message is-error" role="alert">{error}</p>}
    <div className="pi-contact-form-footer"><p>{t.submitNote}</p><button className="pi-button" type="submit">{t.submit}<span aria-hidden="true">←</span></button></div>
  </form>;
}
