import type Lenis from "lenis";

/** The page's smooth scroller, when there is one (not with reduced motion). */
export const scroller: { current: Lenis | null } = { current: null };

export function scrollToY(y: number, immediate = false) {
  if (scroller.current) scroller.current.scrollTo(y, { immediate, duration: 0.7 });
  else window.scrollTo({ top: y, behavior: "auto" });
}
