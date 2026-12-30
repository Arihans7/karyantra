"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { localePath, type Locale } from "@/lib/i18n";
import type { UI } from "@/lib/ui";

const LINKS = [["services", "/services"], ["industries", "/industries"], ["work", "/work"], ["about", "/about"]] as const;

interface Props {
  locale: Locale;
  t: UI["nav"];
  start: string;
  homeLabel: string;
}

export default function Header({ locale, t, start, homeLabel }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const other: Locale = locale === "en" ? "mr" : "en";
  const bare = pathname.replace(/^\/mr(?=\/|$)/, "") || "/";

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="header">
      <div className="wrap header-row">
        <Link href={localePath(locale, "/")} aria-label={homeLabel}>
          <Logo />
        </Link>
        <div className="header-end">
          <nav id="site-nav" className="nav" data-open={open} aria-label={t.label}>
            {LINKS.map(([key, href]) => (
              <Link key={href} href={localePath(locale, href)} aria-current={bare.startsWith(href) ? "page" : undefined}>
                {t[key]}
              </Link>
            ))}
            <Link href={localePath(locale, "/contact")} className="btn btn-marigold btn-small">
              {start}
            </Link>
          </nav>
          {/* A plain link: the other language has its own document and lang tag. */}
          <a className="lang" href={localePath(other, bare)} hrefLang={`${other}-IN`} lang={other}>
            {other === "mr" ? "मराठी" : "English"}
          </a>
          <button type="button" className="menu-button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen((v) => !v)}>
            {open ? t.close : t.menu}
          </button>
        </div>
      </div>
    </header>
  );
}
