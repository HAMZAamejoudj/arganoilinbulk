"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Globe, Menu, X } from "lucide-react";
import type { Ui } from "@/content";
import { locales, type Locale } from "@/i18n/routing";
import { Link, usePathname } from "@/i18n/navigation";
import { localePath } from "@/lib/seo";

const languageNames: Record<Locale, string> = { en: "English", fr: "Français", ar: "العربية", es: "Español" };
type Item = { label: string; href: string; children?: [string, string][] };

export function Header({ locale, t }: { locale: Locale; t: Pick<Ui, "a11y" | "nav" | "search"> }) {
  const { nav, a11y } = t;
  const pathname = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const header = useRef<HTMLElement>(null);
  const burger = useRef<HTMLButtonElement>(null);

  const isHome = pathname === "/";

  useEffect(() => {
    if (!isHome) {
      setScrolled(false);
      return;
    }
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  const items: Item[] = [
    { label: nav.products, href: "/products", children: [["/products", nav.allGrades], ["/products/cosmetic-argan-oil", nav.cosmetic], ["/products/culinary-argan-oil", nav.culinary]] },
    { label: nav.buying, href: "/bulk-wholesale", children: [["/bulk-wholesale", nav.bulk], ["/packaging", nav.packaging], ["/packaging#calculator", nav.calculator]] },
    { label: nav.privateLabel, href: "/private-label" },
    { label: nav.quality, href: "/quality", children: [["/quality#control", nav.qualityControl], ["/quality#documents", nav.documents], ["/quality#certifications", nav.certifications], ["/sourcing", nav.sourcing]] },
    { label: nav.benefits, href: "/benefits" },
    { label: nav.blog, href: "/blog" },
    { label: nav.company, href: "/about", children: [["/about", nav.about], ["/faq", nav.faq], ["/contact", nav.contact]] },
  ];
  const close = () => { setOpen(null); setMobile(false); };
  const inside = (i: Item) => [i.href, ...(i.children ?? []).map(([h]) => h.split("#")[0])].some((h) => pathname === h || pathname.startsWith(`${h}/`));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (mobile) burger.current?.focus();
      else if (open) header.current?.querySelector<HTMLElement>(`[data-menu="${CSS.escape(open)}"]`)?.focus();
      setOpen(null); setMobile(false);
    };
    const onDown = (e: PointerEvent) => { if (!header.current?.contains(e.target as Node)) setOpen(null); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("pointerdown", onDown); };
  }, [open, mobile]);

  useEffect(() => { document.documentElement.classList.toggle("menu-open", mobile); }, [mobile]);

  return (
    <header className={`header${isHome ? " header--home" : ""}${isHome && !scrolled ? " header--seamless" : ""}`} ref={header}>
      <div className="header__bg" aria-hidden="true">
        <div className="header__bg-cream" />
        <svg className="header__bg-curve" viewBox="0 0 150 76" fill="none" preserveAspectRatio="none">
          <path d="M0,0 L138,0 C82,10 66,54 6,76 L0,76 Z" fill="#FBF8F0" />
          <path d="M6,76 C66,54 82,10 138,0 L148,0 C90,13 76,56 18,76 Z" fill="#FFF2C6" />
          {(!isHome || scrolled) && (
            <path d="M18,76 C76,56 90,13 148,0 L150,0 L150,76 Z" fill="#DF9D14" />
          )}
        </svg>
        <div className="header__bg-gold" />
      </div>

      <div className="wrap header-row">
        <Link href="/" className="logo" onClick={close} aria-label={`Argan Oil In Bulk, ${nav.home}`}>
          <Image src="/images/brand/logo.webp" alt="Argan Oil In Bulk" width={1056} height={416} sizes="150px" priority />
        </Link>

        <nav id="main-nav" className={mobile ? "nav is-open" : "nav"} aria-label={a11y.mainNav}>
          <ul>
            {items.map((i) => (
              <li key={i.label} className={i.children ? "has-menu" : undefined}>
                {i.children ? (
                  <>
                    <button type="button" data-menu={i.label} className={inside(i) ? "nav-link is-current" : "nav-link"} aria-expanded={open === i.label} onClick={() => setOpen(open === i.label ? null : i.label)}>
                      {i.label}<ChevronDown size={16} aria-hidden />
                    </button>
                    <ul className="menu" hidden={open !== i.label}>
                      {i.children.map(([href, label]) => (
                        <li key={href}><Link href={href} onClick={close} aria-current={pathname === href ? "page" : undefined}>{label}</Link></li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <Link href={i.href} onClick={close} className={inside(i) ? "nav-link is-current" : "nav-link"} aria-current={pathname === i.href ? "page" : undefined}>{i.label}</Link>
                )}
              </li>
            ))}
          </ul>
          <Link className="btn nav-cta" href="/request-quote" onClick={close}>{nav.quote}</Link>
        </nav>

        <div className="header-tools">
          <div className="has-menu">
            <button type="button" data-menu="lang" className="icon-btn lang" aria-label={`${a11y.language}: ${languageNames[locale]}`} aria-expanded={open === "lang"} onClick={() => setOpen(open === "lang" ? null : "lang")}>
              <Globe size={20} aria-hidden /><span aria-hidden>{locale.toUpperCase()}</span>
            </button>
            {/* Plain links: text direction and fonts change, so the new language loads as a full page. */}
            <ul className="menu menu-end" hidden={open !== "lang"}>
              {locales.map((l) => (
                <li key={l}><a href={localePath(l, pathname.slice(1))} lang={l} hrefLang={l} aria-current={l === locale ? "true" : undefined}>{languageNames[l]}</a></li>
              ))}
            </ul>
          </div>
          <Link className="btn header-cta" href="/request-quote" onClick={close}>{nav.quote}</Link>
          <button type="button" ref={burger} className="icon-btn burger" aria-label={mobile ? a11y.close : a11y.menu} aria-expanded={mobile} aria-controls="main-nav" onClick={() => { setOpen(null); setMobile(!mobile); }}>
            {mobile ? <X size={24} aria-hidden /> : <Menu size={24} aria-hidden />}
          </button>
        </div>
      </div>
    </header>
  );
}
