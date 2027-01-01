"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Mark } from "./Logo";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * The full logo across the foot of every page. "Karya" and "yantra" share "ya"
 * (in Marathi, कार्य and यंत्र share य): the last stretch of scroll turns the gears
 * and pulls the two words together there.
 */
export default function LogoReveal({ parts: [first, shared, second] }: { parts: string[] }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const word = el.querySelector<HTMLElement>(".reveal-b")!;
      const overlap = el.querySelector<HTMLElement>(".reveal-ya")!;
      const joined = () => -overlap.getBoundingClientRect().width;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: el, start: "top 96%", end: "max", scrub: 0.5, invalidateOnRefresh: true },
          })
          .fromTo(word, { x: () => el.offsetWidth * 0.3 }, { x: joined, ease: "power2.inOut" }, 0)
          // The stylesheet turns the gears by this much, each at its own ratio.
          .fromTo(el, { "--turn": 1 }, { "--turn": 0 }, 0);
      });
      mm.add("(prefers-reduced-motion: reduce)", () => void gsap.set(word, { x: joined }));
    },
    { scope: root },
  );

  return (
    <div ref={root} className="reveal" aria-hidden="true">
      <Mark />
      <span className="reveal-a">{first}<span className="reveal-ya">{shared}</span></span>
      <span className="reveal-b">{second}</span>
    </div>
  );
}
