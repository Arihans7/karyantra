import Image from "next/image";
import Link from "next/link";
import { localePath, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";
import { getProjects, type Project } from "@/lib/work";

/** The project running on a laptop and a phone. */
export function Devices({ project, priority }: { project: Project; priority?: boolean }) {
  return (
    <div className="devices">
      <Image src={project.render} alt={`${project.heroAlt}. ${project.phoneAlt}.`} width={2400} height={1500} sizes="(min-width: 1480px) 1480px, 100vw" priority={priority} />
    </div>
  );
}

export default function Showcase({ locale, as: Tag = "h3" }: { locale: Locale; as?: "h2" | "h3" }) {
  const t = ui(locale);
  return (
    <div className="showcase">
      {getProjects(locale).map((p) => (
        <article key={p.slug} className="show">
          <Devices project={p} />
          <div className="wrap show-text">
            <div>
              <Tag className="show-name">{p.name}</Tag>
              <p className="show-kind">{p.kind}</p>
            </div>
            <div>
              <p>{p.summary}</p>
              {p.note && <p className="note">{p.note}</p>}
              <div className="actions">
                <a className="btn btn-solid" href={p.live} target="_blank" rel="noopener">
                  {t.openLive}<span className="sr">: {p.name} {t.newTab}</span>
                </a>
                <Link className="btn btn-line" href={localePath(locale, `/work/${p.slug}`)}>
                  {t.readCase}<span className="sr">: {p.name}</span>
                </Link>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
