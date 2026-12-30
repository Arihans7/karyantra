"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface Props {
  src: string;
  alt: string;
  height: number;
  address: string;
  priority?: boolean;
}

/** A browser window whose page scrolls as you scroll past it. */
export default function PanFrame({ src, alt, height, address, priority }: Props) {
  const view = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const img = view.current!.querySelector("img")!;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(img, {
          y: () => -Math.max(0, img.offsetHeight - view.current!.offsetHeight),
          ease: "none",
          scrollTrigger: { trigger: view.current, start: "top 45%", end: "bottom 5%", scrub: true, invalidateOnRefresh: true },
        });
      });
    },
    { scope: view },
  );

  return (
    <div className="browser">
      <div className="browser-bar" aria-hidden="true">{address}</div>
      <div ref={view} className="browser-view">
        <Image src={src} alt={alt} width={1440} height={height} sizes="(min-width: 1000px) 60vw, 92vw" priority={priority} />
      </div>
    </div>
  );
}
