import Link from "next/link";
import MachineSvg from "./MachineSvg";
import { localePath, type Locale } from "@/lib/i18n";
import { breadcrumbLd, JsonLd } from "@/lib/seo";
import { ui } from "@/lib/ui";

interface Props {
  locale: Locale;
  title: string;
  intro: string;
  crumbs: { name: string; path: string }[];
  children?: React.ReactNode;
}

export default function PageHero({ locale, title, intro, crumbs, children }: Props) {
  const t = ui(locale);
  const trail = [{ name: t.home, path: "/" }, ...crumbs];
  return (
    <section className="page-hero">
      <JsonLd data={breadcrumbLd(locale, trail)} />
      <MachineSvg className="page-hero-machine" />
      <div className="wrap">
        <nav aria-label={t.breadcrumb} className="crumbs">
          <ol>
            {trail.map((c, i) => (
              <li key={c.path}>
                {i < trail.length - 1 ? <Link href={localePath(locale, c.path)}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="display">{title}</h1>
        <p className="lead">{intro}</p>
        {children}
      </div>
    </section>
  );
}
