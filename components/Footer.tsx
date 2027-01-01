import Link from "next/link";
import LogoReveal from "./LogoReveal";
import { localePath, type Locale } from "@/lib/i18n";
import { getIndustries } from "@/lib/industries";
import { getServices } from "@/lib/services";
import { SITE } from "@/lib/site";
import { ui } from "@/lib/ui";
import { getProjects } from "@/lib/work";

export default function Footer({ locale }: { locale: Locale }) {
  const t = ui(locale);
  const columns = [
    { title: t.nav.services, links: getServices(locale).map((s) => [`/services/${s.slug}`, s.name]) },
    { title: t.nav.industries, links: getIndustries(locale).map((i) => [`/industries/${i.slug}`, i.name]) },
    { title: t.nav.work, links: getProjects(locale).map((p) => [`/work/${p.slug}`, p.name]) },
    {
      title: t.footer.company,
      links: [["/about", t.nav.about], ["/repeat-work-calculator", t.nav.calculator], ["/contact", t.nav.contact]],
    },
  ];
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <p>{t.footer.line}</p>
          <address>
            <span>{t.place}</span>
            <a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </address>
        </div>
        {columns.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h2>{c.title}</h2>
            <ul>
              {c.links.map(([href, label]) => (
                <li key={href}><Link href={localePath(locale, href)}>{label}</Link></li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <p className="wrap footer-legal">© {new Date().getFullYear()} Karyantra</p>
      <LogoReveal parts={t.name.parts} />
    </footer>
  );
}
