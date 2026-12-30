import { gearPoints, planetCentre, pose, toPath, PLANET, PLANETS, SUN } from "./gear";

/** The logo mark as a standalone SVG string, for the icon and share images. */
export function markSvg(size: number, background?: string) {
  const p = pose(0);
  const sun = toPath(gearPoints(SUN));
  const planet = toPath(gearPoints(PLANET));
  const view = background ? 30 : 23.5;
  const planets = Array.from({ length: PLANETS }, (_, k) => {
    const [x, y] = planetCentre(k);
    return `<g transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${((p.planet(k) * 180) / Math.PI).toFixed(2)})"><path d="${planet}" fill="${k % 2 ? "#ffffff" : "#ee2f86"}"/><circle r="2.2" fill="#360a26"/></g>`;
  }).join("");
  const bg = background ? `<rect x="-30" y="-30" width="60" height="60" rx="13" fill="${background}"/>` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${-view} ${-view} ${view * 2} ${view * 2}">${bg}<path d="${sun}" fill="#ffb326"/><circle r="4" fill="#360a26"/>${planets}</svg>`;
}
