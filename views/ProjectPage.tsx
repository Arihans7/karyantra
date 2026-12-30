import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContactBand from "@/components/ContactBand";
import PageHero from "@/components/PageHero";
import { Plate } from "@/components/Showcase";
import { fill, localePath, type Locale } from "@/lib/i18n";
import { JsonLd, pageMeta, providerRef } from "@/lib/seo";
import { getService } from "@/lib/services";
import { SITE_URL } from "@/lib/site";
import { ui } from "@/lib/ui";
import { getProject } from "@/lib/work";

export const projectMeta = (locale: Locale, slug: string) => {
  const p = getProject(locale, slug);
  return p ? pageMeta(locale, { title: p.title, description: p.description, path: `/work/${slug}` }) : {};
};

export default function ProjectPage({ locale, slug }: { locale: Locale; slug: string }) {
  const p = getProject(locale, slug);
  if (!p) notFound();
  const t = ui(locale);
  const to = (path: string) => localePath(locale, path);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: p.name,
          headline: p.title,
          description: p.description,
          url: `${SITE_URL}${to(`/work/${slug}`)}`,
          sameAs: p.live,
          image: `${SITE_URL}${p.hero}`,
          creator: providerRef,
        }}
      />
      <PageHero locale={locale} title={p.title} intro={p.summary} crumbs={[{ name: t.nav.work, path: "/work" }, { name: p.name, path: `/work/${slug}` }]}>
        <div className="actions">
          <a className="btn btn-marigold" href={p.live} target="_blank" rel="noopener">
            {t.openLive}<span className="sr"> {t.newTab}</span>
          </a>
        </div>
        {p.note && <p className="note">{p.note}</p>}
      </PageHero>

      <section className="case-plate"><div className="wrap"><Plate project={p} priority /></div></section>

      <section className="section">
        <div className="wrap split">
          <h2 className="display">{t.project.problem}</h2>
          <div className="prose">{p.problem.map((x) => <p key={x}>{x}</p>)}</div>
        </div>
      </section>

      <section className="section tint">
        <div className="wrap split">
          <h2 className="display">{t.project.built}</h2>
          <dl className="gets">
            {p.built.map((b) => (
              <div key={b.title}>
                <dt>{b.title}</dt>
                <dd>{b.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="wrap shots">
          {p.shots.map((s) => (
            <figure key={s.src}>
              <Image src={s.src} alt={s.alt} width={1440} height={900} sizes="(min-width: 1000px) 50vw, 92vw" />
              <figcaption>{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="section tint">
        <div className="wrap split">
          <h2 className="display">{t.project.behind}</h2>
          <div className="prose">
            <p>{fill(t.project.stack, { tools: p.stack.join(", ") })}</p>
            <p>{t.project.services}</p>
            <ul className="link-list">
              {p.services.map((x) => <li key={x}><Link href={to(`/services/${x}`)}>{getService(locale, x)?.name}</Link></li>)}
            </ul>
          </div>
        </div>
      </section>
      <ContactBand locale={locale} title={t.band.similar} />
    </>
  );
}
