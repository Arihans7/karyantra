import Link from "next/link";
import { notFound } from "next/navigation";
import Compare from "@/components/Compare";
import ContactBand from "@/components/ContactBand";
import Faq from "@/components/Faq";
import PageHero from "@/components/PageHero";
import { Devices } from "@/components/Showcase";
import { localePath, type Locale } from "@/lib/i18n";
import { getIndustry } from "@/lib/industries";
import { areaServed, JsonLd, pageMeta, providerRef } from "@/lib/seo";
import { getService } from "@/lib/services";
import { SITE_URL } from "@/lib/site";
import { ui } from "@/lib/ui";
import { getProject } from "@/lib/work";

export const industryMeta = (locale: Locale, slug: string) => {
  const i = getIndustry(locale, slug);
  return i ? pageMeta(locale, { title: i.title, description: i.description, path: `/industries/${slug}` }) : {};
};

export default function IndustryPage({ locale, slug }: { locale: Locale; slug: string }) {
  const i = getIndustry(locale, slug);
  const project = i && getProject(locale, i.project);
  if (!i || !project) notFound();
  const t = ui(locale);
  const to = (path: string) => localePath(locale, path);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: i.title,
          description: i.description,
          url: `${SITE_URL}${to(`/industries/${slug}`)}`,
          audience: { "@type": "BusinessAudience", name: i.name },
          areaServed,
          provider: providerRef,
        }}
      />
      <PageHero locale={locale} still="edge" title={i.h1} intro={i.intro} crumbs={[{ name: t.nav.industries, path: "/industries" }, { name: i.name, path: `/industries/${slug}` }]}>
        <div className="actions">
          <Link href={to("/contact")} className="btn btn-solid">{t.start}</Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="wrap">
          <h2 className="display">{t.industry.compare}</h2>
          <Compare rows={i.compare} t={t.industry} />
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <h2 className="display">{t.industry.modules}</h2>
          <dl className="gets">
            {i.modules.map((m) => (
              <div key={m.title}>
                <dt>{m.title}</dt>
                <dd>{m.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2 className="display">{t.industry.proof}</h2>
            <div>
              <p>{i.proof}</p>
              {project.note && <p className="note">{project.note}</p>}
              <div className="actions">
                <a className="btn btn-solid" href={project.live} target="_blank" rel="noopener">
                  {t.openLive}<span className="sr">: {project.name} {t.newTab}</span>
                </a>
                <Link className="btn btn-line" href={to(`/work/${project.slug}`)}>{t.readCase}</Link>
              </div>
            </div>
          </div>
        </div>
        <Devices project={project} />
      </section>

      <section className="section">
        <div className="wrap split">
          <h2 className="display">{t.industry.faq}</h2>
          <Faq items={i.faq} />
        </div>
      </section>

      <section className="section">
        <div className="wrap split">
          <h2 className="display">{t.industry.services}</h2>
          <ul className="link-list">
            {i.services.map((x) => <li key={x}><Link href={to(`/services/${x}`)}>{getService(locale, x)?.name}</Link></li>)}
          </ul>
        </div>
      </section>
      <ContactBand locale={locale} />
    </>
  );
}
