import { gearPoints, planetCentre, pose, toPath, PLANET, PLANETS, SUN } from "@/lib/gear";

const p = pose(0);
const sun = toPath(gearPoints(SUN));
const planet = toPath(gearPoints(PLANET));

/** The hero gearbox, reduced to its sun and six planets. */
export function Mark({ size = 40 }: { size?: number }) {
  return (
    <svg className="mark" width={size} height={size} viewBox="-23.5 -23.5 47 47" aria-hidden="true">
      <path d={sun} fill="var(--marigold)" transform={`rotate(${(p.sun * 180) / Math.PI})`} />
      <circle r="4" fill="var(--mark-hole, var(--wine))" />
      {Array.from({ length: PLANETS }, (_, k) => {
        const [x, y] = planetCentre(k);
        return (
          <g key={k} transform={`translate(${x.toFixed(3)} ${y.toFixed(3)}) rotate(${((p.planet(k) * 180) / Math.PI).toFixed(3)})`}>
            <path d={planet} fill={k % 2 ? "var(--mark-steel, #fff)" : "var(--mark-rani, var(--rani-lit))"} />
            <circle r="2.2" fill="var(--mark-hole, var(--wine))" />
          </g>
        );
      })}
    </svg>
  );
}

export default function Logo() {
  return (
    <span className="logo" lang="en">
      <Mark />
      <span>Karyantra</span>
    </span>
  );
}
