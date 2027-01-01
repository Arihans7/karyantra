import { gearPoints, planetCentre, pose, toPath, PLANET, PLANETS, SUN } from "@/lib/gear";

const p = pose(0);
const deg = (r: number) => ((r * 180) / Math.PI).toFixed(3);
const sun = toPath(gearPoints(SUN));
const planet = toPath(gearPoints(PLANET));

/** The hero gearbox, reduced to its brass sun and six steel planets. */
export function Mark({ size }: { size?: number }) {
  return (
    <svg className="mark" width={size} height={size} viewBox="-23.5 -23.5 47 47" aria-hidden="true">
      <g transform={`rotate(${deg(p.sun)})`}>
        <path className="mark-sun" d={sun} />
      </g>
      <circle r="4" />
      {Array.from({ length: PLANETS }, (_, k) => {
        const [x, y] = planetCentre(k);
        return (
          <g key={k} transform={`translate(${x.toFixed(3)} ${y.toFixed(3)}) rotate(${deg(p.planet(k))})`}>
            <path className="mark-planet" d={planet} />
            <circle r="2.2" />
          </g>
        );
      })}
    </svg>
  );
}

export default function Logo() {
  return (
    <span className="logo" lang="en">
      <Mark size={36} />
      <span>Karyantra</span>
    </span>
  );
}
