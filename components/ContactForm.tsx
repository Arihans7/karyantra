"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { taskCost } from "@/lib/cost";
import { fill } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import type { UI } from "@/lib/ui";

type Errors = { name?: string; details?: string };

/** Nothing is stored on a server: the form writes the message, the visitor sends it. */
export default function ContactForm({ services, t }: { services: string[]; t: UI["form"] }) {
  const [errors, setErrors] = useState<Errors>({});
  const details = useRef<HTMLTextAreaElement>(null);

  // Coming from the calculator: start the message with the visitor's own numbers.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const [people, hours, salary] = ["people", "hours", "salary"].map((k) => Number(q.get(k)));
    if (!(people > 0 && hours > 0 && salary > 0) || !details.current || details.current.value) return;
    const cost = new Intl.NumberFormat("en-IN").format(taskCost(people, hours, salary).yearlyCost);
    details.current.value = fill(t.fromCalculator, { people, hours, cost });
  }, [t]);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const by = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value");
    const name = String(data.get("name")).trim();
    const about = String(data.get("details")).trim();

    const next: Errors = {};
    if (!name) next.name = t.errorName;
    if (about.length < 10) next.details = t.errorDetails;
    setErrors(next);
    if (next.name || next.details) {
      form.querySelector<HTMLElement>(next.name ? "#c-name" : "#c-details")?.focus();
      return;
    }

    const text = fill(t.message, { name, need: String(data.get("need")), details: about });
    if (by === "email") {
      window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(fill(t.subject, { name }))}&body=${encodeURIComponent(text)}`;
    } else {
      window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    }
  };

  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="field">
        <label htmlFor="c-name">{t.name}</label>
        <input id="c-name" name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? "e-name" : undefined} />
        {errors.name && <p id="e-name" className="error">{errors.name}</p>}
      </div>
      <div className="field">
        <label htmlFor="c-need">{t.need}</label>
        <select id="c-need" name="need" defaultValue={t.unsure}>
          <option>{t.unsure}</option>
          {services.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      <div className="field">
        <label htmlFor="c-details">{t.details}</label>
        <textarea ref={details} id="c-details" name="details" rows={6} aria-invalid={!!errors.details} aria-describedby={errors.details ? "e-details" : undefined} placeholder={t.example} />
        {errors.details && <p id="e-details" className="error">{errors.details}</p>}
      </div>
      <div className="actions">
        <button className="btn btn-rani" type="submit" value="whatsapp">{t.whatsapp}</button>
        <button className="btn btn-line-dark" type="submit" value="email">{t.email}</button>
      </div>
      <p className="note">{t.note}</p>
    </form>
  );
}
