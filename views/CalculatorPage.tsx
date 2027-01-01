import Calculator from "@/components/Calculator";
import ContactBand from "@/components/ContactBand";
import PageHero from "@/components/PageHero";
import { localePath, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { ui } from "@/lib/ui";

const PATH = "/repeat-work-calculator";

export const calculatorMeta = (locale: Locale) => {
  const t = ui(locale).calc;
  return pageMeta(locale, { title: t.metaTitle, description: t.metaDescription, path: PATH });
};

export default function CalculatorPage({ locale }: { locale: Locale }) {
  const t = ui(locale);
  return (
    <>
      <PageHero locale={locale} still="top" title={t.calc.title} intro={t.calc.intro} crumbs={[{ name: t.nav.calculator, path: PATH }]} />
      <section className="section calc-section">
        <div className="wrap"><Calculator t={t.calc} contactHref={localePath(locale, "/contact")} /></div>
      </section>
      <section className="section">
        <div className="wrap split">
          <h2 className="display">{t.calc.howTitle}</h2>
          <div className="prose">{t.calc.how.map((x) => <p key={x}>{x}</p>)}</div>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <h2 className="display">{t.calc.nextTitle}</h2>
          <dl className="gets">
            {t.calc.next.map((x) => (
              <div key={x.title}>
                <dt>{x.title}</dt>
                <dd>{x.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <ContactBand locale={locale} />
    </>
  );
}
