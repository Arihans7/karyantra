import type { Industry } from "@/lib/industries";
import type { UI } from "@/lib/ui";

/** The same tasks by hand and with software. */
export default function Compare({ rows, t }: { rows: Industry["compare"]; t: UI["industry"] }) {
  return (
    <table className="compare">
      <thead>
        <tr>
          <th scope="col">{t.task}</th>
          <th scope="col">{t.today}</th>
          <th scope="col">{t.after}</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.task}>
            <th scope="row">{r.task}</th>
            <td data-label={t.today}>{r.today}</td>
            <td data-label={t.after}>{r.after}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
