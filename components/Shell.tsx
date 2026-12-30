import Footer from "./Footer";
import Header from "./Header";
import SmoothScroll from "./SmoothScroll";
import type { Locale } from "@/lib/i18n";
import { JsonLd, orgLd } from "@/lib/seo";
import { ui } from "@/lib/ui";

export default function Shell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const t = ui(locale);
  return (
    <body>
      <a className="skip" href="#main">{t.skip}</a>
      <JsonLd data={orgLd} />
      <SmoothScroll />
      <Header locale={locale} t={t.nav} start={t.start} homeLabel={t.homeLabel} />
      <main id="main">{children}</main>
      <Footer locale={locale} />
    </body>
  );
}
