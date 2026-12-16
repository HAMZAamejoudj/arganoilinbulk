import type { Locale } from "@/i18n/routing";
import type { Block } from "@/lib/markdown";
import { isInquiryType } from "@/lib/inquiry";
import { getUi } from "@/lib/content";
import { densityRange, formatReference } from "@/data/reference";
import { Calculator } from "@/components/tools/Calculator";
import { InquiryForm } from "@/components/tools/InquiryForm";
import { GradeCards } from "@/components/products/GradeCards";
import { PackScale } from "@/components/products/PackScale";
import { ContactDetails } from "./ContactDetails";
import { GuideList } from "./GuideList";
import { Inline } from "./Inline";

function Table({ head, rows, label }: { head: string[]; rows: string[][]; label: string }) {
  return (
    <div className="table-wrap" role="region" aria-label={label} tabIndex={0}>
      <table data-cols={head.length}>
        <thead><tr>{head.map((h, i) => (h ? <th key={i} scope="col">{h}</th> : <td key={i} />))}</tr></thead>
        <tbody>
          {rows.map((r, y) => (
            <tr key={y}>{r.map((c, x) => (x === 0 ? <th key={x} scope="row"><Inline text={c} /></th> : <td key={x}><Inline text={c} /></td>))}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Component({ name, arg, locale }: { name: string; arg: string; locale: Locale }) {
  const t = getUi(locale);
  switch (name) {
    case "grades": return <GradeCards locale={locale} />;
    case "packscale": return <PackScale locale={locale} />;
    case "guides": return <GuideList locale={locale} />;
    case "contact": return <ContactDetails locale={locale} />;
    case "calculator":
      return <Calculator locale={locale} t={t.calc} grades={t.grades} packs={t.packs} litre={t.scale.litres} density={densityRange} densityText={formatReference("density", locale)} />;
    case "form":
      if (!isInquiryType(arg)) throw new Error(`Unknown form type: ${arg}`);
      return <InquiryForm type={arg} t={t.form} grades={t.grades} packs={t.packs} />;
    default: throw new Error(`Unknown component: ${name}`);
  }
}

export function Blocks({ blocks, locale, label }: { blocks: Block[]; locale: Locale; label: string }) {
  return blocks.map((b, i) => {
    switch (b.type) {
      case "p": return <p key={i}><Inline text={b.text} /></p>;
      case "ul": return <ul key={i}>{b.items.map((t) => <li key={t}><Inline text={t} /></li>)}</ul>;
      case "ol": return <ol key={i}>{b.items.map((t) => <li key={t}><Inline text={t} /></li>)}</ol>;
      case "table": return <Table key={i} head={b.head} rows={b.rows} label={label} />;
      case "callout": return <p key={i} className="callout"><Inline text={b.text} /></p>;
      case "component": return <Component key={i} name={b.name} arg={b.arg} locale={locale} />;
    }
  });
}
