export type Locale = "en" | "mr";

/** English lives at the root, Marathi under /mr. Slugs are the same in both. */
export const localePath = (locale: Locale, path: string) =>
  locale === "en" ? path : path === "/" ? "/mr" : `/mr${path}`;

export const fill = (text: string, values: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ""));
