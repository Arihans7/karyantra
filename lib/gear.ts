/**
 * One planetary gearbox, used by the logo, the hero and the carousel rim.
 * Ring teeth = sun + 2 x planet, and (sun + ring) divides by the planet count,
 * so every tooth really meshes.
 */
export const SUN = 18;
export const PLANET = 12;
export const RING = SUN + 2 * PLANET;
export const PLANETS = 6;

const TAU = Math.PI * 2;

export type Pt = [number, number];

/** Outline of a gear with module 1 (pitch radius = teeth / 2). */
export function gearPoints(teeth: number, internal = false): Pt[] {
  const rp = teeth / 2;
  const tip = internal ? rp - 0.85 : rp + 0.85;
  const root = internal ? rp + 1.1 : rp - 1.1;
  const pitch = TAU / teeth;
  const pts: Pt[] = [];
  const at = (r: number, a: number) => pts.push([Math.cos(a) * r, Math.sin(a) * r]);
  for (let i = 0; i < teeth; i++) {
    const c = i * pitch;
    at(root, c - pitch * 0.33);
    at(rp, c - pitch * 0.235);
    at(tip, c - pitch * 0.125);
    at(tip, c + pitch * 0.125);
    at(rp, c + pitch * 0.235);
    at(root, c + pitch * 0.33);
  }
  return pts;
}

export const toPath = (pts: Pt[], s = 1) =>
  "M" + pts.map(([x, y]) => `${(x * s).toFixed(2)} ${(y * s).toFixed(2)}`).join("L") + "Z";

/** Rotation of every part for a given sun angle, carrier held still. */
export function pose(sun: number) {
  const planet = (k: number) => {
    const th = (k * TAU) / PLANETS;
    return th + Math.PI + (SUN * (th - sun) - Math.PI) / PLANET;
  };
  const ring = -(Math.PI - PLANET * planet(0)) / RING;
  return { sun, planet, ring };
}

export const planetCentre = (k: number): Pt => {
  const th = (k * TAU) / PLANETS;
  const d = (SUN + PLANET) / 2;
  return [Math.cos(th) * d, Math.sin(th) * d];
};
