import Link from "next/link";
import ContactBand from "@/components/ContactBand";
import Glyph from "@/components/Glyph";
import PageHero from "@/components/PageHero";
import { localePath, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { getServices } from "@/lib/services";
import { ui } from "@/lib/ui";

export const servicesMeta = (locale: Locale) => {
  const t = ui(locale).servicesPage;
  return pageMeta(locale, { title: t.metaTitle, description: t.metaDescription, path: "/services" });
};

export default function Services({ locale }: { locale: Locale }) {
  const t = ui(locale);
  return (
    <>
      <PageHero locale={locale} title={t.servicesPage.title} intro={t.servicesPage.intro} crumbs={[{ name: t.nav.services, path: "/services" }]} />
      <section className="section">
        <ul className="wrap service-list">
          {getServices(locale).map((s) => (
            <li key={s.slug}>
              <Link href={localePath(locale, `/services/${s.slug}`)}>
                <span className={`service-glyph tone-${s.tone}`}><Glyph slug={s.slug} /></span>
                <span className="service-copy">
                  <h2>{s.name}</h2>
                  <p>{s.card}</p>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <ContactBand locale={locale} title={t.band.unsure} />
    </>
  );
}
