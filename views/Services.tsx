import ContactBand from "@/components/ContactBand";
import PageHero from "@/components/PageHero";
import ServiceList from "@/components/ServiceList";
import type { Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { ui } from "@/lib/ui";

export const servicesMeta = (locale: Locale) => {
  const t = ui(locale).servicesPage;
  return pageMeta(locale, { title: t.metaTitle, description: t.metaDescription, path: "/services" });
};

export default function Services({ locale }: { locale: Locale }) {
  const t = ui(locale);
  return (
    <>
      <PageHero locale={locale} still="mesh" title={t.servicesPage.title} intro={t.servicesPage.intro} crumbs={[{ name: t.nav.services, path: "/services" }]} />
      <section className="section"><div className="wrap"><ServiceList locale={locale} as="h2" /></div></section>
      <ContactBand locale={locale} title={t.band.unsure} />
    </>
  );
}
