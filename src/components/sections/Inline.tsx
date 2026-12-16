import { Fragment, type ReactNode } from "react";
import { Link } from "@/i18n/navigation";

const link = (key: number, label: string, href: string): ReactNode =>
  /^https?:/.test(href) ? <a key={key} href={href} rel="noopener">{label}</a> : <Link key={key} href={href}>{label}</Link>;

/** Keeps "43–49.1%" in low-to-high order inside right-to-left text. */
const ranges = (text: string): ReactNode =>
  text.split(/(\d[\d.,]*–\d[\d.,]*\d%?|\d–\d%?)/g).map((t, i) => (i % 2 ? <bdi key={i} dir="ltr">{t}</bdi> : t));

/** Renders **bold** and [label](href) inside content text. */
export function Inline({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
        if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
        const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
        return m ? link(i, m[1], m[2]) : <Fragment key={i}>{ranges(part)}</Fragment>;
      })}
    </>
  );
}
