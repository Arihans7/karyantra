"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

interface Props {
  label: string;
  tabs: { key: string; name: string; panel: ReactNode }[];
}

/** Pick a trade, see its work. Every panel is in the page, so search engines read all of them. */
export default function TradeTabs({ label, tabs }: Props) {
  const [on, setOn] = useState(0);
  const id = useId();
  const list = useRef<HTMLDivElement>(null);

  const onKey = (e: KeyboardEvent) => {
    const last = tabs.length - 1;
    const next = { ArrowRight: on === last ? 0 : on + 1, ArrowLeft: on === 0 ? last : on - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setOn(next);
    list.current!.querySelectorAll<HTMLElement>("[role=tab]")[next].focus();
  };

  return (
    <div className="trades">
      <div ref={list} role="tablist" aria-label={label} className="trade-tabs" onKeyDown={onKey}>
        {tabs.map((t, i) => (
          <button key={t.key} type="button" role="tab" id={`${id}t${i}`} aria-controls={`${id}p${i}`} aria-selected={i === on} tabIndex={i === on ? 0 : -1} onClick={() => setOn(i)}>
            {t.name}
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div key={t.key} role="tabpanel" id={`${id}p${i}`} aria-labelledby={`${id}t${i}`} hidden={i !== on}>
          {t.panel}
        </div>
      ))}
    </div>
  );
}
