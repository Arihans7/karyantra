import Link from "next/link";
import ArcCarousel from "@/components/ArcCarousel";
import Calculator from "@/components/Calculator";
import ContactBand from "@/components/ContactBand";
import Faq from "@/components/Faq";
import HeroMachine from "@/components/HeroMachine";
import Industries from "@/components/Industries";
import NameMerge from "@/components/NameMerge";
import Showcase from "@/components/Showcase";
import StackBelt from "@/components/StackBelt";
import { localePath, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { getServices } from "@/lib/services";
import { STACK_GROUPS } from "@/lib/stack";
import { ui } from "@/lib/ui";

export const homeMeta = (locale: Locale) =>
  pageMeta(locale, { title: ui(locale).siteTitle, description: ui(locale).siteDescription, path: "/", absolute: true });

export default function Home({ locale }: { locale: Locale }) {
  const t = ui(locale);
  const to = (path: string) => localePath(locale, path);
  const lang = locale === "en" ? "sa" : undefined;
  return (
    <>
      <section className="hero">
        <HeroMachine />
        <div className="wrap hero-text">
          <h1 className="display">{t.hero.title}</h1>
          <p>{t.hero.text}</p>
          <div className="actions">
            <Link href={to("/contact")} className="btn btn-marigold">{t.start}</Link>
            <Link href={to("/work")} className="btn btn-line">{t.seeWork}</Link>
          </div>
        </div>
      </section>

      <section className="section name">
        <div className="wrap">
          <NameMerge parts={t.name.parts} />
          <div className="name-text">
            <h2>{t.name.title}</h2>
            <p>
              <span lang={lang} className="deva">{t.name.words[0]}</span>
              {t.name.and}
              <span lang={lang} className="deva">{t.name.words[1]}</span>
              {t.name.after}
            </p>
          </div>
        </div>
      </section>

      <section className="section work">
        <div className="wrap">
          <div className="section-head">
            <h2 className="display">{t.showcase.title}</h2>
            <p>{t.showcase.text}</p>
          </div>
          <Showcase locale={locale} />
        </div>
      </section>

      <section className="arc-section" aria-label={t.nav.services}>
        <ArcCarousel
          t={t.arc}
          items={getServices(locale).map(({ slug, name, card, tone }) => ({ slug, name, card, tone, href: to(`/services/${slug}`) }))}
        />
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2 className="display">{t.industries.title}</h2>
            <p>{t.industries.text}</p>
          </div>
          <Industries locale={locale} />
        </div>
      </section>

      <section className="section calc-section">
        <div className="wrap">
          <div className="section-head">
            <h2 className="display">{t.calc.title}</h2>
            <p>{t.calc.intro}</p>
          </div>
          <Calculator t={t.calc} contactHref={to("/contact")} moreHref={to("/repeat-work-calculator")} />
        </div>
      </section>

      <section className="section stack">
        <div className="wrap">
          <div className="section-head">
            <h2 className="display">{t.stack.title}</h2>
            <p>{t.stack.text}</p>
          </div>
          <StackBelt pause={t.stack.pause} run={t.stack.run} />
          <dl className="stack-list">
            {STACK_GROUPS.map((tools, i) => (
              <div key={tools}>
                <dt>{t.stack.jobs[i]}</dt>
                <dd>{tools}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section steps-section">
        <div className="wrap">
          <h2 className="display">{t.steps.title}</h2>
          <ol className="steps">
            {t.steps.items.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section faq-section">
        <div className="wrap split">
          <h2 className="display">{t.faqTitle}</h2>
          <Faq items={t.faq} />
        </div>
      </section>

      <ContactBand locale={locale} />
    </>
  );
}
