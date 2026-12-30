"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { fill } from "@/lib/i18n";
import { HOURS_PER_DAY, taskCost } from "@/lib/cost";
import type { UI } from "@/lib/ui";

const rupees = new Intl.NumberFormat("en-IN");
const REELS = 9;

/** A mechanical counter: each digit is a reel that rolls to its number. */
function Counter({ value }: { value: number }) {
  // Commas sit at fixed places from the right (lakh, crore), so reels never jump.
  const digits = String(value).padStart(REELS, "0").split("").map(Number);
  const used = String(value).length;
  return (
    <div className="counter" aria-hidden="true">
      <span className="counter-sign">₹</span>
      {digits.map((d, i) => {
        const fromRight = REELS - i;
        if (fromRight > Math.max(used, 5)) return null;
        const comma = fromRight === 4 || fromRight === 6 || fromRight === 8;
        return (
          <span key={fromRight} className="counter-cell">
            <span className="reel" data-idle={fromRight > used}>
              <span className="reel-strip" style={{ transform: `translateY(${-d * 10}%)` }}>
                {Array.from({ length: 10 }, (_, n) => <span key={n}>{n}</span>)}
              </span>
            </span>
            {comma && <span className="counter-comma" data-idle={fromRight > used}>,</span>}
          </span>
        );
      })}
    </div>
  );
}

interface SliderProps {
  label: string;
  value: number;
  text: string;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
}

function Slider({ label, value, text, min, max, step, onChange }: SliderProps) {
  const id = useId();
  return (
    <div className="slider">
      <label htmlFor={id}>{label}</label>
      <output htmlFor={id}>{text}</output>
      <input
        id={id} type="range" min={min} max={max} step={step} value={value} aria-valuetext={text}
        style={{ "--at": `${((value - min) / (max - min)) * 100}%` } as React.CSSProperties}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

interface Props {
  t: UI["calc"];
  contactHref: string;
  /** Link to the page that explains the sum. Left out on that page itself. */
  moreHref?: string;
}

export default function Calculator({ t, contactHref, moreHref }: Props) {
  const [people, setPeople] = useState(2);
  const [hours, setHours] = useState(2);
  const [salary, setSalary] = useState(15000);
  const sum = taskCost(people, hours, salary);

  const values = { cost: rupees.format(sum.yearlyCost), hours: rupees.format(sum.yearlyHours) };
  const hoursText = hours === 0.5 ? t.minutes : hours === 1 ? t.hoursOne : fill(t.hoursUnit, { n: hours });

  return (
    <div className="calc">
      <div className="calc-inputs">
        <Slider label={t.people} value={people} min={1} max={20} step={1} onChange={setPeople}
          text={people === 1 ? t.peopleOne : fill(t.peopleUnit, { n: people })} />
        <Slider label={t.hours} value={hours} min={0.5} max={HOURS_PER_DAY} step={0.5} onChange={setHours} text={hoursText} />
        <Slider label={t.salary} value={salary} min={6000} max={80000} step={1000} onChange={setSalary} text={`₹${rupees.format(salary)}`} />
      </div>
      <div className="calc-result">
        <p className="calc-label" aria-hidden="true">{t.result}</p>
        <Counter value={sum.yearlyCost} />
        <p className="sr" role="status">{fill(t.spoken, values)}</p>
        <p className="calc-hours" aria-hidden="true">{fill(t.hoursLine, values)}</p>
        <p className="calc-note">{t.note}</p>
        <div className="actions">
          <Link className="btn btn-marigold" href={`${contactHref}?people=${people}&hours=${hours}&salary=${salary}`}>{t.ask}</Link>
          {moreHref && <Link className="btn btn-line" href={moreHref}>{t.more}</Link>}
        </div>
      </div>
    </div>
  );
}

