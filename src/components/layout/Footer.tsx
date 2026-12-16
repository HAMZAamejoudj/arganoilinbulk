import Image from "next/image";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { business } from "@/data/business";
import { getUi } from "@/lib/content";

export function Footer({ locale }: { locale: Locale }) {
  const { nav, footer, contact } = getUi(locale);
  const columns: [string, [string, string][]][] = [
    [footer.buy, [["/products/cosmetic-argan-oil", nav.cosmetic], ["/products/culinary-argan-oil", nav.culinary], ["/bulk-wholesale", nav.bulk], ["/packaging", nav.packaging], ["/private-label", nav.privateLabel], ["/request-quote", nav.quote]]],
    [footer.learn, [["/quality", nav.quality], ["/sourcing", nav.sourcing], ["/benefits", nav.benefits], ["/blog", nav.blog], ["/faq", nav.faq]]],
    [footer.company, [["/about", nav.about], ["/contact", nav.contact], ["/privacy-policy", nav.privacy], ["/terms", nav.terms]]],
  ];
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Image src="/images/brand/logo.webp" alt={business.site} width={1056} height={416} sizes="190px" />
          <p>{footer.tagline}</p>
          <address>
            <a href={`mailto:${business.email}`}>{business.email}</a>
            <a href={`tel:${business.phoneHref}`} dir="ltr">{business.phone}</a>
            <a href={`https://wa.me/${business.whatsapp}`} rel="noopener">{contact.whatsapp}</a>
          </address>
        </div>
        {columns.map(([title, links]) => (
          <div key={title}>
            <h2>{title}</h2>
            <ul>{links.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
          </div>
        ))}
      </div>
      <p className="wrap footer-legal">© {new Date().getFullYear()} {business.site}. {footer.rights} <span>{footer.operated}</span></p>
    </footer>
  );
}
