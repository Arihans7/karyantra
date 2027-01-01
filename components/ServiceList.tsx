import Link from "next/link";
import { localePath, type Locale } from "@/lib/i18n";
import { getServices } from "@/lib/services";

export default function ServiceList({ locale, as: Tag = "h3" }: { locale: Locale; as?: "h2" | "h3" }) {
  return (
    <ul className="big-list">
      {getServices(locale).map((s) => (
        <li key={s.slug}>
          <Link href={localePath(locale, `/services/${s.slug}`)}>
            <Tag>{s.name}</Tag>
            <p>{s.card}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
