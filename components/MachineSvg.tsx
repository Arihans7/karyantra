import { gearPoints, planetCentre, pose, toPath, PLANET, PLANETS, RING, SUN } from "@/lib/gear";

const p = pose(0);
const deg = (r: number) => ((r * 180) / Math.PI).toFixed(3);
const ring = `M25.5 0A25.5 25.5 0 1 0 -25.5 0A25.5 25.5 0 1 0 25.5 0Z${toPath(gearPoints(RING, true))}`;
const sun = toPath(gearPoints(SUN));
const planet = toPath(gearPoints(PLANET));

/** Flat drawing of the gearbox, for page headers and browsers without WebGL. */
export default function MachineSvg({ className = "machine-svg" }: { className?: string }) {
  return (
    <svg className={className} viewBox="-26 -26 52 52" aria-hidden="true">
      <path d={ring} fillRule="evenodd" fill="var(--m-ring, #8d8f9e)" transform={`rotate(${deg(p.ring)})`} />
      <path d={sun} fill="var(--m-sun, var(--marigold))" />
      <circle r="4.4" fill="var(--wine)" />
      {Array.from({ length: PLANETS }, (_, k) => {
        const [x, y] = planetCentre(k);
        return (
          <g key={k} transform={`translate(${x.toFixed(3)} ${y.toFixed(3)}) rotate(${deg(p.planet(k))})`}>
            <path d={planet} fill={k % 2 ? "var(--m-steel, #c9cbd6)" : "var(--m-rani, var(--rani))"} />
            <circle r="2" fill="var(--wine)" />
          </g>
        );
      })}
    </svg>
  );
}
