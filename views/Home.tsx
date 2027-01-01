import Image from "next/image";
import Link from "next/link";
import Calculator from "@/components/Calculator";
import Compare from "@/components/Compare";
import ContactBand from "@/components/ContactBand";
import Faq from "@/components/Faq";
import HeroMachine from "@/components/HeroMachine";
import ServiceList from "@/components/ServiceList";
import Showcase from "@/components/Showcase";
import TradeTabs from "@/components/TradeTabs";
import { localePath, type Locale } from "@/lib/i18n";
import { getIndustries } from "@/lib/industries";
import { pageMeta } from "@/lib/seo";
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
        <HeroMachine pause={t.hero.pause} play={t.hero.play} />
        <div className="wrap hero-text">
          <h1 className="display">{t.hero.title}</h1>
          <p>{t.hero.text}</p>
          <div className="actions">
            <Link href={to("/contact")} className="btn btn-solid">{t.start}</Link>
            <Link href={to("/work")} className="btn btn-line">{t.seeWork}</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap name-text">
          <h2 className="display">{t.name.title}</h2>
          <p>
            <span lang={lang} className="deva">{t.name.words[0]}</span>
            {t.name.and}
            <span lang={lang} className="deva">{t.name.words[1]}</span>
            {t.name.after}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap section-head">
          <h2 className="display">{t.showcase.title}</h2>
          <p>{t.showcase.text}</p>
        </div>
        <Showcase locale={locale} />
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="display list-head">{t.services.title}</h2>
          <ServiceList locale={locale} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2 className="display">{t.industries.title}</h2>
            <p>{t.industries.text}</p>
          </div>
          <TradeTabs
            label={t.nav.industries}
            tabs={getIndustries(locale).map((i) => ({
              key: i.slug,
              name: i.name,
              panel: (
                <>
                  <Compare rows={i.compare} t={t.industry} />
                  <div className="actions">
                    <Link className="btn btn-line" href={to(`/industries/${i.slug}`)}>{i.h1}</Link>
                  </div>
                </>
              ),
            }))}
          />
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

      <section className="steps-section">
        <div className="steps-still">
          <Image src="/render/mesh.webp" alt="" width={2400} height={1350} sizes="(min-width: 1000px) 50vw, 100vw" />
        </div>
        <div className="steps-text">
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

      <section className="section">
        <div className="wrap split">
          <h2 className="display">{t.faqTitle}</h2>
          <Faq items={t.faq} />
        </div>
      </section>

      <ContactBand locale={locale} />
    </>
  );
}
