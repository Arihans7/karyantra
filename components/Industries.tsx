import Link from "next/link";
import { localePath, type Locale } from "@/lib/i18n";
import { getIndustries } from "@/lib/industries";

export default function Industries({ locale, as: Tag = "h3" }: { locale: Locale; as?: "h2" | "h3" }) {
  return (
    <ul className="trade-list">
      {getIndustries(locale).map((i) => (
        <li key={i.slug}>
          <Link href={localePath(locale, `/industries/${i.slug}`)}>
            <Tag>{i.name}</Tag>
            <p>{i.line}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
