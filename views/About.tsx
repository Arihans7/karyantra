import ContactBand from "@/components/ContactBand";
import PageHero from "@/components/PageHero";
import type { Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { STACK_GROUPS } from "@/lib/stack";
import { ui } from "@/lib/ui";

export const aboutMeta = (locale: Locale) => {
  const t = ui(locale).aboutPage;
  return pageMeta(locale, { title: t.metaTitle, description: t.metaDescription, path: "/about" });
};

export default function About({ locale }: { locale: Locale }) {
  const t = ui(locale);
  const a = t.aboutPage;
  return (
    <>
      <PageHero locale={locale} still="bearing" title={a.title} intro={a.intro} crumbs={[{ name: t.nav.about, path: "/about" }]} />
      <section className="section">
        <div className="wrap">
          <ul className="founders">
            {t.founders.map((name) => (
              <li key={name}>
                <h2 className="display">{name}</h2>
                <p>{t.founderRole}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <h2 className="display">{a.whyTitle}</h2>
          <div className="prose">{a.why.map((x) => <p key={x}>{x}</p>)}</div>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <h2 className="display">{a.rulesTitle}</h2>
          <dl className="gets">
            {a.rules.map((r) => (
              <div key={r.title}>
                <dt>{r.title}</dt>
                <dd>{r.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <div>
            <h2 className="display">{t.stack.title}</h2>
            <p className="under">{t.stack.text}</p>
          </div>
          <dl className="gets">
            {STACK_GROUPS.map((tools, i) => (
              <div key={tools}>
                <dt>{t.stack.jobs[i]}</dt>
                <dd>{tools}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <ContactBand locale={locale} />
    </>
  );
}
