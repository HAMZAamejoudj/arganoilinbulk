import type { Locale } from "@/i18n/routing";
import { business } from "@/data/business";
import { getUi } from "@/lib/content";

export function ContactDetails({ locale }: { locale: Locale }) {
  const { contact } = getUi(locale);
  const a = business.address;
  return (
    <dl className="contact-details">
      <div><dt>{contact.email}</dt><dd><a href={`mailto:${business.email}`}>{business.email}</a></dd></div>
      <div><dt>{contact.phone}</dt><dd><a href={`tel:${business.phoneHref}`} dir="ltr">{business.phone}</a></dd></div>
      <div><dt>{contact.whatsapp}</dt><dd><a href={`https://wa.me/${business.whatsapp}`} rel="noopener" dir="ltr">{business.phone}</a></dd></div>
      <div><dt>{contact.address}</dt><dd><address dir="ltr">{business.operator}<br />{a.street}<br />{a.city} {a.postalCode}, Morocco</address></dd></div>
    </dl>
  );
}
