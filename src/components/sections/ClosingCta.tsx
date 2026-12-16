import type { Locale } from "@/i18n/routing";
import type { Grade } from "@/data/packaging";
import { Link } from "@/i18n/navigation";
import { getUi } from "@/lib/content";
import { SectionDivider } from "@/components/layout/SectionDivider";

export function ClosingCta({ locale, grade }: { locale: Locale; grade?: Grade }) {
  const { cta } = getUi(locale);
  return (
    <>
      <SectionDivider from="cream" to="gold" variant="asymmetric" goldLine />
      <section className="closing">
        <div className="wrap">
          <h2>{cta.title}</h2>
          <div>
            <p>{cta.text}</p>
            <div className="actions">
              <Link className="btn btn-light" href={`/request-quote${grade ? `?grade=${grade}` : ""}`}>{cta.quote}</Link>
              <Link className="btn btn-outline-light" href="/packaging#calculator">{cta.calc}</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
