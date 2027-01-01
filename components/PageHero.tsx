import Image from "next/image";
import Link from "next/link";
import { localePath, type Locale } from "@/lib/i18n";
import { breadcrumbLd, JsonLd } from "@/lib/seo";
import { ui } from "@/lib/ui";

/** Close-ups of the gearbox, in public/render. */
export const STILLS = ["mesh", "bearing", "top", "edge"] as const;

interface Props {
  locale: Locale;
  title: string;
  intro: string;
  crumbs: { name: string; path: string }[];
  /** Left out on project pages, where the project is the picture. */
  still?: (typeof STILLS)[number];
  children?: React.ReactNode;
}

export default function PageHero({ locale, title, intro, crumbs, still, children }: Props) {
  const t = ui(locale);
  const trail = [{ name: t.home, path: "/" }, ...crumbs];
  return (
    <section className="page-hero" data-still={still}>
      <JsonLd data={breadcrumbLd(locale, trail)} />
      {still && <Image className="page-hero-still" src={`/render/${still}.webp`} alt="" width={2400} height={1350} sizes="(min-width: 900px) 70vw, 100vw" priority />}
      <div className="wrap">
        <h1 className="display">{title}</h1>
        <p className="lead">{intro}</p>
        {children}
        <nav aria-label={t.breadcrumb} className="crumbs">
          <ol>
            {trail.map((c, i) => (
              <li key={c.path}>
                {i < trail.length - 1 ? <Link href={localePath(locale, c.path)}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}
