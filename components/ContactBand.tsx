import Link from "next/link";
import { fill, localePath, type Locale } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import { ui } from "@/lib/ui";

export default function ContactBand({ locale, title }: { locale: Locale; title?: string }) {
  const t = ui(locale);
  return (
    <section className="band">
      <div className="wrap band-grid">
        <h2 className="display">{title ?? t.band.title}</h2>
        <div>
          <p>{t.band.text}</p>
          <div className="actions">
            <Link href={localePath(locale, "/contact")} className="btn btn-marigold">{t.start}</Link>
            <a className="btn btn-line" href={`tel:${SITE.phone}`}>{fill(t.band.call, { phone: SITE.phoneDisplay })}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
