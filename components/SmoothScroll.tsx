"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scroller } from "@/lib/lenis";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.12, anchors: { offset: -72 } });
    scroller.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      scroller.current = null;
    };
  }, []);

  // Opening a question or switching a tab changes the page height.
  useEffect(() => {
    let wait = 0;
    const ro = new ResizeObserver(() => {
      window.clearTimeout(wait);
      wait = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    });
    ro.observe(document.body);
    return () => {
      window.clearTimeout(wait);
      ro.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!window.location.hash) scroller.current?.scrollTo(0, { immediate: true, force: true });
    scroller.current?.resize();
    ScrollTrigger.refresh();
  }, [pathname]);

  return null;
}
