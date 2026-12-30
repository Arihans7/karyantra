"use client";

import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Glyph from "./Glyph";
import { gearPoints, toPath } from "@/lib/gear";
import { scrollToY } from "@/lib/lenis";
import type { Service } from "@/lib/services";
import type { UI } from "@/lib/ui";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const RIM_TEETH = 96;
const rim = toPath(gearPoints(RIM_TEETH));

type Item = Pick<Service, "slug" | "name" | "card" | "tone"> & { href: string };

/**
 * Service cards on the rim of one big wheel. The section is tall and its stage
 * sticks (CSS), so ordinary scrolling turns the wheel. Dragging, the buttons and
 * keyboard focus all move the page scroll, which keeps a single source of truth.
 * Without JavaScript or with reduced motion it stays a plain sideways list.
 */
export default function ArcCarousel({ items, t }: { items: Item[]; t: UI["arc"] }) {
  const root = useRef<HTMLDivElement>(null);
  const go = useRef<(step: number) => void>(() => {});
  const last = items.length - 1;

  useGSAP(
    (_, contextSafe) => {
      const el = root.current!;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const stage = el.querySelector<HTMLElement>(".arc-stage")!;
        const cards = gsap.utils.toArray<HTMLElement>(".arc-card", el);
        const wheel = el.querySelector<SVGElement>(".arc-rim")!;
        const pose = { turn: 0, fan: 0 };
        let R = 0;
        let step = 0;

        const measure = () => {
          const w = cards[0].offsetWidth;
          const h = cards[0].offsetHeight;
          R = Math.max(w * 4.4, 1150);
          step = ((w * 1.09) / (R - h)) * (180 / Math.PI) * 0.86;
          const rimR = R - h - 34;
          gsap.set(cards, { transformOrigin: `50% ${R}px` });
          gsap.set(wheel, { width: rimR * 2.04, height: rimR * 2.04, top: cards[0].offsetTop + R - rimR * 1.02 });
        };

        const draw = () => {
          const deck = 1 - pose.fan;
          cards.forEach((card, i) => {
            const offset = i - pose.turn * last;
            card.style.transform = `translate(-50%, ${deck * 90}px) rotate(${offset * step * pose.fan + deck * (i - last / 2) * 1.1}deg)`;
            card.style.zIndex = String(100 - Math.round(Math.abs(offset) * 10));
          });
          wheel.style.transform = `translateX(-50%) rotate(${-pose.turn * last * step + deck * 30}deg)`;
        };

        el.dataset.arc = "on";
        measure();
        draw();

        gsap.to(pose, {
          fan: 1, ease: "power2.out", onUpdate: draw,
          scrollTrigger: { trigger: el, start: "top 65%", end: "top 5%", scrub: 0.5 },
        });
        const turn = gsap.to(pose, {
          turn: 1, ease: "none", onUpdate: draw,
          scrollTrigger: {
            trigger: el, start: "top top", end: "bottom bottom", scrub: 0.35,
            onRefresh: () => { measure(); draw(); },
          },
        }).scrollTrigger!;

        const span = () => turn.end - turn.start;
        const goTo = (i: number) => scrollToY(turn.start + (gsap.utils.clamp(0, last, i) / last) * span());
        go.current = (d) => goTo(Math.round(turn.progress * last) + d);

        const onFocus = (e: FocusEvent) => {
          const i = cards.findIndex((c) => c.contains(e.target as Node));
          if (i >= 0 && (e.target as HTMLElement).matches(":focus-visible")) goTo(i);
        };

        let drag: { x: number; y: number; moved: boolean } | null = null;
        const down = (e: PointerEvent) => {
          if (e.pointerType === "mouse" && e.button === 0) drag = { x: e.clientX, y: window.scrollY, moved: false };
        };
        const move = (e: PointerEvent) => {
          if (!drag) return;
          const dx = e.clientX - drag.x;
          if (Math.abs(dx) > 6) drag.moved = true;
          if (drag.moved) {
            const perCard = span() / last;
            const y = drag.y - (dx / (cards[0].offsetWidth * 1.05)) * perCard;
            scrollToY(gsap.utils.clamp(turn.start, turn.end, y), true);
          }
        };
        const up = () => setTimeout(() => (drag = null), 0);
        const click = (e: MouseEvent) => drag?.moved && e.preventDefault();

        el.addEventListener("focusin", onFocus);
        stage.addEventListener("pointerdown", down);
        window.addEventListener("pointermove", move);
        window.addEventListener("pointerup", up);
        stage.addEventListener("click", click, true);
        return () => {
          delete el.dataset.arc;
          go.current = () => {};
          el.removeEventListener("focusin", onFocus);
          stage.removeEventListener("pointerdown", down);
          window.removeEventListener("pointermove", move);
          window.removeEventListener("pointerup", up);
          stage.removeEventListener("click", click, true);
          cards.forEach((c) => c.removeAttribute("style"));
        };
      });
      void contextSafe;
    },
    { scope: root },
  );

  return (
    <div ref={root} className="arc" style={{ "--cards": items.length } as React.CSSProperties}>
      <div className="arc-stage">
        <div className="wrap arc-head">
          <h2 className="display">{t.title}</h2>
          <div className="arc-buttons">
            <button type="button" aria-label={t.previous} onClick={() => go.current(-1)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4L7 12L15 20" /></svg>
            </button>
            <button type="button" aria-label={t.next} onClick={() => go.current(1)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4L17 12L9 20" /></svg>
            </button>
          </div>
        </div>
        <svg className="arc-rim" viewBox="-49 -49 98 98" aria-hidden="true"><path d={rim} /></svg>
        <ul className="arc-cards">
          {items.map((s) => (
            <li key={s.slug} className={`arc-card tone-${s.tone}`}>
              <Link href={s.href} draggable={false}>
                <Glyph slug={s.slug} />
                <h3>{s.name}</h3>
                <p>{s.card}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
