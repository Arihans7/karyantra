import Link from "next/link";
import { notFound } from "next/navigation";
import ContactBand from "@/components/ContactBand";
import Faq from "@/components/Faq";
import PageHero, { STILLS } from "@/components/PageHero";
import { Devices } from "@/components/Showcase";
import { fill, localePath, type Locale } from "@/lib/i18n";
import { areaServed, JsonLd, pageMeta, providerRef } from "@/lib/seo";
import { getService, getServices } from "@/lib/services";
import { SITE_URL } from "@/lib/site";
import { ui } from "@/lib/ui";
import { getProject } from "@/lib/work";

export const serviceMeta = (locale: Locale, slug: string) => {
  const s = getService(locale, slug);
  return s ? pageMeta(locale, { title: s.title, description: s.description, path: `/services/${slug}` }) : {};
};

export default function Service({ locale, slug }: { locale: Locale; slug: string }) {
  const s = getService(locale, slug);
  if (!s) notFound();
  const t = ui(locale);
  const to = (path: string) => localePath(locale, path);
  const still = STILLS[getServices(locale).findIndex((o) => o.slug === slug) % STILLS.length];
  const project = s.project ? getProject(locale, s.project) : undefined;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.title,
          serviceType: s.name,
          description: s.description,
          url: `${SITE_URL}${to(`/services/${slug}`)}`,
          areaServed,
          provider: providerRef,
        }}
      />
      <PageHero locale={locale} still={still} title={s.h1} intro={s.intro} crumbs={[{ name: t.nav.services, path: "/services" }, { name: s.name, path: `/services/${slug}` }]}>
        <div className="actions">
          <Link href={to("/contact")} className="btn btn-solid">{t.start}</Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="wrap split">
          <h2 className="display">{t.service.signs}</h2>
          <ul className="signs">{s.signs.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <h2 className="display">{t.service.gets}</h2>
          <dl className="gets">
            {s.includes.map((i) => (
              <div key={i.title}>
                <dt>{i.title}</dt>
                <dd>{i.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {project && (
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <h2 className="display">{fill(t.service.seeIn, { name: project.name })}</h2>
              <div>
                <p>{project.summary}</p>
                {project.note && <p className="note">{project.note}</p>}
                <div className="actions">
                  <Link className="btn btn-solid" href={to(`/work/${project.slug}`)}>{t.readCase}</Link>
                </div>
              </div>
            </div>
          </div>
          <Devices project={project} />
        </section>
      )}

      <section className="section">
        <div className="wrap split">
          <h2 className="display">{t.service.faq}</h2>
          <Faq items={s.faq} />
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <h2 className="display">{t.service.others}</h2>
          <ul className="link-list">
            {getServices(locale).filter((o) => o.slug !== slug).map((o) => (
              <li key={o.slug}><Link href={to(`/services/${o.slug}`)}>{o.name}</Link></li>
            ))}
          </ul>
        </div>
      </section>
      <ContactBand locale={locale} />
    </>
  );
}
