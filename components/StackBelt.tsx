"use client";

import { useEffect, useRef, useState } from "react";
import { STACK } from "@/lib/stack";

/*
 * A crossed belt round two pulleys draws an infinity sign, and it makes the
 * pulleys turn in opposite directions. With 45 degree strands:
 * pulley distance D from the centre, belt radius R = D sin 45.
 */
const D = 300;
const C = Math.SQRT1_2;
const R = D * C;
const HALF = D * C; // centre to tangent point, along a strand
const ARC = R * 1.5 * Math.PI;
const LENGTH = 4 * HALF + 2 * ARC;
const SPEED = 74;

const wrap = (s: number) => ((s % LENGTH) + LENGTH) % LENGTH;

/** Position on the belt, and which strand passes on top at the crossing. */
function at(raw: number): { x: number; y: number; over: boolean } {
  let s = wrap(raw);
  if (s < HALF) return { x: s * C, y: s * C, over: true };
  s -= HALF;
  if (s < ARC) {
    const a = 0.75 * Math.PI - s / R;
    return { x: D + Math.cos(a) * R, y: Math.sin(a) * R, over: s < ARC / 2 };
  }
  s -= ARC;
  if (s < 2 * HALF) return { x: (HALF - s) * C, y: (s - HALF) * C, over: false };
  s -= 2 * HALF;
  if (s < ARC) {
    const a = 0.25 * Math.PI + s / R;
    return { x: -D + Math.cos(a) * R, y: Math.sin(a) * R, over: s > ARC / 2 };
  }
  s -= ARC;
  return { x: (s - HALF) * C, y: (s - HALF) * C, over: true };
}

const T = D * C * C;
const LOOP = `M${-T} ${-T}L${T} ${T}A${R} ${R} 0 1 0 ${T} ${-T}L${-T} ${T}A${R} ${R} 0 1 1 ${-T} ${-T}Z`;
const OVER = `M${-T * 0.98} ${-T * 0.98}L${T * 0.98} ${T * 0.98}`;

const badge = (i: number, shift: number, tall: boolean) => {
  const p = at((i / STACK.length) * LENGTH + shift);
  const [x, y] = tall ? [p.y, p.x] : [p.x, p.y];
  return { t: `translate(${x.toFixed(1)} ${y.toFixed(1)})`, over: p.over };
};

function Pulley({ side }: { side: -1 | 1 }) {
  return (
    <g transform={`translate(${side * D} 0)`}>
      <g className="pulley" data-side={side}>
        <circle r={R - 50} className="pulley-rim" />
        {Array.from({ length: 6 }, (_, i) => (
          <path key={i} d={`M0 0V${-(R - 62)}`} transform={`rotate(${i * 60})`} className="pulley-spoke" />
        ))}
        <circle r="34" className="pulley-hub" />
        <circle r="13" className="pulley-pin" />
      </g>
    </g>
  );
}

function Belt({ tall }: { tall: boolean }) {
  const w = 2 * (D + R + 52);
  const h = 2 * (R + 52);
  const turn = tall ? "matrix(0 1 1 0 0 0)" : undefined;
  return (
    <svg
      className={tall ? "belt belt-tall" : "belt belt-wide"}
      viewBox={tall ? `${-h / 2} ${-w / 2} ${h} ${w}` : `${-w / 2} ${-h / 2} ${w} ${h}`}
      data-tall={tall}
      aria-hidden="true"
    >
      <g transform={turn}>
        <Pulley side={-1} />
        <Pulley side={1} />
        <path d={LOOP} className="belt-band" />
      </g>
      <g className="belt-under" />
      <g transform={turn}>
        <path d={OVER} className="belt-gap" />
        <path d={OVER} className="belt-band" />
      </g>
      <g className="belt-over">
        {STACK.map((tech, i) => (
          <g key={tech.name} className="belt-badge" transform={badge(i, 0, tall).t}>
            <circle r="35" />
            <use href={`#tech-${i}`} x="-18" y="-18" width="36" height="36" />
          </g>
        ))}
      </g>
    </svg>
  );
}

export default function StackBelt({ pause, run }: { pause: string; run: string }) {
  const root = useRef<HTMLDivElement>(null);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setRunning(false);
  }, []);

  useEffect(() => {
    const el = root.current!;
    const belts = [...el.querySelectorAll<SVGSVGElement>(".belt")].map((svg) => ({
      svg,
      tall: svg.dataset.tall === "true",
      under: svg.querySelector(".belt-under")!,
      over: svg.querySelector(".belt-over")!,
      badges: [...svg.querySelectorAll<SVGGElement>(".belt-badge")],
      pulleys: [...svg.querySelectorAll<SVGGElement>(".pulley")],
    }));
    let shift = Number(el.dataset.shift || 0);
    let frame = 0;
    let before = 0;
    let visible = false;

    const draw = () => {
      for (const b of belts) {
        if (!b.svg.getClientRects().length) continue;
        b.badges.forEach((g, i) => {
          const p = badge(i, shift, b.tall);
          g.setAttribute("transform", p.t);
          const layer = p.over ? b.over : b.under;
          if (g.parentNode !== layer) layer.appendChild(g);
        });
        const a = (shift / R) * (180 / Math.PI);
        b.pulleys.forEach((g) => g.setAttribute("transform", `rotate(${(-Number(g.dataset.side) * a).toFixed(2)})`));
      }
    };
    const loop = (now: number) => {
      shift = wrap(shift + (SPEED * Math.min(now - before, 50)) / 1000);
      before = now;
      draw();
      frame = requestAnimationFrame(loop);
    };
    const sync = () => {
      cancelAnimationFrame(frame);
      if (running && visible) {
        before = performance.now();
        frame = requestAnimationFrame(loop);
      }
    };
    draw();
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    io.observe(el);
    window.addEventListener("resize", draw);
    return () => {
      el.dataset.shift = String(shift);
      cancelAnimationFrame(frame);
      io.disconnect();
      window.removeEventListener("resize", draw);
    };
  }, [running]);

  return (
    <div ref={root} className="belt-box">
      <svg width="0" height="0" className="belt-defs" aria-hidden="true">
        {STACK.map((tech, i) => (
          <symbol key={tech.name} id={`tech-${i}`} viewBox="0 0 24 24"><path d={tech.path} /></symbol>
        ))}
      </svg>
      <Belt tall={false} />
      <Belt tall />
      <button type="button" className="belt-toggle" onClick={() => setRunning((v) => !v)}>
        {running ? pause : run}
      </button>
    </div>
  );
}
