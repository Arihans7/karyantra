import Image from "next/image";
import Link from "next/link";
import PanFrame from "./PanFrame";
import { localePath, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/ui";
import { getProjects, type Project } from "@/lib/work";

export function Plate({ project, priority }: { project: Project; priority?: boolean }) {
  return (
    <div className="plate" style={{ background: project.plate }}>
      <PanFrame src={project.hero} alt={project.heroAlt} height={project.heroH} address={project.live.replace("https://", "")} priority={priority} />
      <div className="phone">
        <Image src={project.phone} alt={project.phoneAlt} width={390} height={844} sizes="220px" />
      </div>
    </div>
  );
}

export default function Showcase({ locale, as: Tag = "h3" }: { locale: Locale; as?: "h2" | "h3" }) {
  const t = ui(locale);
  return (
    <div className="showcase">
      {getProjects(locale).map((p) => (
        <article key={p.slug} className="show">
          <div className="show-text">
            <Tag className="show-name">{p.name}</Tag>
            <p className="show-kind">{p.kind}</p>
            <p>{p.summary}</p>
            {p.note && <p className="note">{p.note}</p>}
            <div className="actions">
              <a className="btn btn-rani" href={p.live} target="_blank" rel="noopener">
                {t.openLive}<span className="sr">: {p.name} {t.newTab}</span>
              </a>
              <Link className="btn btn-line-dark" href={localePath(locale, `/work/${p.slug}`)}>
                {t.readCase}<span className="sr">: {p.name}</span>
              </Link>
            </div>
          </div>
          <Plate project={p} />
        </article>
      ))}
    </div>
  );
}
