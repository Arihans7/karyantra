import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import { fill, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { getServices } from "@/lib/services";
import { SITE } from "@/lib/site";
import { ui } from "@/lib/ui";

export const contactMeta = (locale: Locale) => {
  const t = ui(locale).contactPage;
  return pageMeta(locale, { title: t.metaTitle, description: t.metaDescription, path: "/contact" });
};

export default function Contact({ locale }: { locale: Locale }) {
  const t = ui(locale);
  const c = t.contactPage;
  return (
    <>
      <PageHero locale={locale} still="edge" title={c.title} intro={c.intro} crumbs={[{ name: t.nav.contact, path: "/contact" }]} />
      <section className="section">
        <div className="wrap contact-grid">
          <ContactForm t={t.form} services={getServices(locale).map((s) => s.name)} />
          <address className="contact-direct">
            <h2>{c.direct}</h2>
            <dl>
              <div><dt>{c.phone}</dt><dd><a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a></dd></div>
              <div>
                <dt>WhatsApp</dt>
                <dd>
                  <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener">
                    {fill(c.message, { phone: SITE.phoneDisplay })}<span className="sr"> {t.newTab}</span>
                  </a>
                </dd>
              </div>
              <div><dt>{c.email}</dt><dd><a href={`mailto:${SITE.email}`}>{SITE.email}</a></dd></div>
              <div><dt>{c.based}</dt><dd>{t.place}</dd></div>
            </dl>
          </address>
        </div>
      </section>
    </>
  );
}
