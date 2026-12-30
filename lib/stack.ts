import {
  siExpress, siFastapi, siFirebase, siGsap, siMongodb, siNextdotjs, siNodedotjs,
  siPython, siReact, siTailwindcss, siThreedotjs, siTypescript, siVercel,
} from "simple-icons";

// Thirteen on purpose. With an odd count, badges on the two strands of the
// crossed belt take turns at the crossing instead of arriving together.
export const STACK = [
  siReact, siNodedotjs, siNextdotjs, siMongodb, siTypescript, siFirebase, siThreedotjs,
  siPython, siTailwindcss, siExpress, siGsap, siFastapi, siVercel,
].map((i) => ({ name: i.title, path: i.path }));

/** Grouped by job. The job names are in lib/ui.ts, in this order. */
export const STACK_GROUPS = [
  "React, Next.js, TypeScript, Tailwind CSS",
  "Three.js, GSAP",
  "Node.js, Express, Python, FastAPI",
  "MongoDB, Firebase, Vercel",
];
