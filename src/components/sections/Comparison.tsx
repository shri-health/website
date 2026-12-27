import { Label } from "@/components/ui/Label";
import { RevealText } from "@/components/motion/RevealText";

const columns = ["Shri Health", "A yearly check-up", "Hospital when unwell"] as const;

const rows: { label: string; values: [string, string, string] }[] = [
  { label: "Where care happens", values: ["At home", "You travel to a lab", "You travel, often unwell"] },
  { label: "How often someone checks", values: ["Every 10 days, and daily through the band", "Once a year", "Only when something is wrong"] },
  { label: "Who reads your reports", values: ["A doctor, against your last results", "Often no one explains them", "A doctor, for that visit"] },
  { label: "Between visits", values: ["Band data reviewed every week", "Nothing", "Nothing"] },
  { label: "At 2 am", values: ["Your Health Manager answers", "No one to call", "The emergency room"] },
  { label: "Your family", values: ["Kept informed, with your permission", "Only if you tell them", "When something has happened"] },
];

/** Plain comparison against the two usual alternatives. Shri Health's column is highlighted, the rest stays quiet. */
export function Comparison() {
  return (
    <section aria-labelledby="compare-heading" className="bg-surface py-24 lg:py-32">
      <div className="mx-auto max-w-[90rem] px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <Label>Compared</Label>
            <RevealText id="compare-heading" text="Not a check-up. A year of being looked after." className="type-h2 mt-6 max-w-2xl" />
          </div>
          <p className="max-w-md text-lg text-ink-soft lg:justify-self-end">Most people see a doctor once a year, or when something has already gone wrong. Here is the difference.</p>
        </div>

        <div className="mt-16 overflow-x-auto">
          <table className="w-full min-w-[46rem] border-collapse text-left">
            <caption className="sr-only">Shri Health compared with a yearly check-up and hospital visits when unwell</caption>
            <thead>
              <tr>
                <th scope="col" className="w-[22%] pb-5" />
                {columns.map((c, i) => (
                  <th key={c} scope="col" className={i === 0 ? "rounded-t-md bg-green-800 px-6 pb-5 pt-6 align-bottom text-ivory" : "px-6 pb-5 align-bottom text-ink-muted"}>
                    <span className={i === 0 ? "font-display text-2xl font-medium tracking-[-0.03em]" : "type-label"}>{c}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, ri) => (
                <tr key={r.label} className="border-t border-ink/12">
                  <th scope="row" className="type-label py-5 pr-6 align-top font-medium text-ink-muted">
                    {r.label}
                  </th>
                  {r.values.map((v, i) => (
                    <td key={i} className={i === 0 ? `bg-green-800 px-6 py-5 align-top text-ivory ${ri === rows.length - 1 ? "rounded-b-md" : ""}` : "px-6 py-5 align-top text-ink-soft"}>
                      {i === 0 && <span aria-hidden className="mr-2 inline-block size-1.5 -translate-y-0.5 rounded-full bg-gold-300" />}
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
