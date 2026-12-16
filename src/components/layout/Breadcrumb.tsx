import { Link } from "@/i18n/navigation";

export function Breadcrumb({ trail, label }: { trail: { name: string; path: string }[]; label: string }) {
  return (
    <nav className="crumbs" aria-label={label}>
      <ol>
        {trail.map((t, i) => (
          <li key={t.path}>
            {i === trail.length - 1 ? <span aria-current="page">{t.name}</span> : <Link href={`/${t.path}`}>{t.name}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
