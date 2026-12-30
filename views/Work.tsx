import ContactBand from "@/components/ContactBand";
import PageHero from "@/components/PageHero";
import Showcase from "@/components/Showcase";
import type { Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { ui } from "@/lib/ui";

export const workMeta = (locale: Locale) => {
  const t = ui(locale).workPage;
  return pageMeta(locale, { title: t.metaTitle, description: t.metaDescription, path: "/work" });
};

export default function Work({ locale }: { locale: Locale }) {
  const t = ui(locale);
  return (
    <>
      <PageHero locale={locale} title={t.workPage.title} intro={t.workPage.intro} crumbs={[{ name: t.nav.work, path: "/work" }]} />
      <section className="section"><div className="wrap"><Showcase locale={locale} as="h2" /></div></section>
      <ContactBand locale={locale} />
    </>
  );
}
