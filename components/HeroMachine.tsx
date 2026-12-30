"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useState, type ReactNode } from "react";
import MachineSvg from "./MachineSvg";

const MachineScene = dynamic(() => import("./MachineScene"), { ssr: false });

/** Shows the flat drawing if the browser refuses to start WebGL. */
class SceneGuard extends Component<{ onFail: () => void; children: ReactNode }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function HeroMachine() {
  const [mode, setMode] = useState<"wait" | "3d" | "flat">("wait");

  // Let the page finish loading and settle first, then bring in the 3D code.
  useEffect(() => {
    if (!("WebGL2RenderingContext" in window)) return setMode("flat");
    let idle = 0;
    const later = window.requestIdleCallback ?? ((fn: () => void) => window.setTimeout(fn, 200));
    const cancel = window.cancelIdleCallback ?? window.clearTimeout;
    const start = () => (idle = later(() => setMode("3d"), { timeout: 1200 }));
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      cancel(idle);
    };
  }, []);

  return (
    <div className="hero-machine" aria-hidden="true">
      {mode === "3d" && (
        <SceneGuard onFail={() => setMode("flat")}>
          <MachineScene onFail={() => setMode("flat")} />
        </SceneGuard>
      )}
      {mode === "flat" && <MachineSvg />}
    </div>
  );
}
