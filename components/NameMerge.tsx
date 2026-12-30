"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** "karya" and "yantra" share "ya" (in Marathi, कार्य and यंत्र share य). Scrolling slides them together there. */
export default function NameMerge({ parts: [first, shared, second] }: { parts: string[] }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const word = root.current!.querySelector<HTMLElement>(".merge-b")!;
      const overlap = root.current!.querySelector<HTMLElement>(".merge-ya")!;
      const joined = () => -overlap.getBoundingClientRect().width - parseFloat(getComputedStyle(word).marginLeft);
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(word, { x: 0 }, {
          x: joined,
          ease: "power2.inOut",
          scrollTrigger: { trigger: root.current, start: "top 62%", end: "top 18%", scrub: 0.4, invalidateOnRefresh: true },
        });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => void gsap.set(word, { x: joined }));
    },
    { scope: root },
  );

  return (
    <div ref={root} className="merge" aria-hidden="true">
      <span className="merge-a">{first}<span className="merge-ya">{shared}</span></span>
      <span className="merge-b">{second}</span>
    </div>
  );
}
