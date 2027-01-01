"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  pause: string;
  play: string;
}

/** The gearbox film. It turns slowly by itself and speeds up while the page is being scrolled. */
export default function HeroMachine({ pause, play }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setRunning(false);
  }, []);

  useEffect(() => {
    const el = video.current!;
    // React leaves "muted" out of the server HTML, and browsers only start silent films by themselves.
    el.muted = true;
    if (!running) return el.pause();

    let frame = 0;
    let y = window.scrollY;
    let before = performance.now();
    let rate = 1;
    const loop = (now: number) => {
      const dt = Math.max(now - before, 1);
      const speed = Math.abs(window.scrollY - y) / dt;
      y = window.scrollY;
      before = now;
      rate += (1 + Math.min(speed * 1.2, 3) - rate) * 0.08;
      // Browsers restart their decoder clock on every change, so skip tiny ones.
      if (Math.abs(el.playbackRate - rate) > 0.1) el.playbackRate = rate;
      frame = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver((entries) => {
      cancelAnimationFrame(frame);
      // A fast scroll can deliver several changes at once. Only the latest one is true now.
      if (!entries[entries.length - 1].isIntersecting) return el.pause();
      // Low power mode may refuse to play: show the poster and offer the button.
      // Any other error is only play being cut short by a quick scroll away.
      el.play().catch((err: DOMException) => err.name === "NotAllowedError" && setRunning(false));
      y = window.scrollY;
      before = performance.now();
      frame = requestAnimationFrame(loop);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [running]);

  return (
    <>
      <video ref={video} className="hero-film" poster="/render/gearbox.webp" muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1}>
        <source src="/render/gearbox-small.mp4" type="video/mp4" media="(max-width: 899px)" />
        <source src="/render/gearbox.mp4" type="video/mp4" />
      </video>
      <button type="button" className="hero-toggle" onClick={() => setRunning((v) => !v)}>
        {running ? pause : play}
      </button>
    </>
  );
}
