import ContactBand from "@/components/ContactBand";
import Industries from "@/components/Industries";
import PageHero from "@/components/PageHero";
import type { Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { ui } from "@/lib/ui";

export const industriesMeta = (locale: Locale) => {
  const t = ui(locale).industriesPage;
  return pageMeta(locale, { title: t.metaTitle, description: t.metaDescription, path: "/industries" });
};

export default function IndustriesPage({ locale }: { locale: Locale }) {
  const t = ui(locale);
  return (
    <>
      <PageHero locale={locale} still="top" title={t.industriesPage.title} intro={t.industriesPage.intro} crumbs={[{ name: t.nav.industries, path: "/industries" }]} />
      <section className="section"><div className="wrap"><Industries locale={locale} as="h2" /></div></section>
      <ContactBand locale={locale} />
    </>
  );
}
