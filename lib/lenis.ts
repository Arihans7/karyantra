import type Lenis from "lenis";

/** The page's smooth scroller, when there is one (not with reduced motion). */
export const scroller: { current: Lenis | null } = { current: null };
