import { clarification } from "@/content/hmaas";
import { comparison, exclusions, labPanels, planGroups, type LabPanelId } from "@/content/plans";
import { RevealGroup } from "@/components/motion/RevealGroup";
import { Section, SectionHeading } from "@/components/ui/Section";

/** Every inclusion, side by side, one table per group of packs. Scrolls sideways on phones. */
export function Comparison() {
  return (
    <Section tone="ivory" labelledBy="compare-heading">
      <SectionHeading id="compare-heading" eyebrow="Compare" title="Every inclusion, side by side." intro="All inclusions, screening limits, consultation entitlements and additional charges are governed by the final membership schedule." />
      <div className="mt-12 space-y-12">
        {planGroups.map((g) => {
          const t = comparison[g.id];
          return (
            <div key={g.id}>
              <h3 className="type-h3">{g.title}</h3>
              <div className="mt-4 overflow-x-auto rounded-2xl border border-line bg-surface">
                <table className="w-full min-w-[38rem] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-line">
                      <th scope="col" className="px-5 py-3.5 text-[10px] font-normal uppercase tracking-[0.18em] text-ink-muted">
                        Particulars
                      </th>
                      {t.plans.map((p) => (
                        <th key={p} scope="col" className="px-5 py-3.5 font-display text-base font-normal text-ink">
                          {p}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {t.rows.map(([label, ...cells]) => (
                      <tr key={label} className="border-t border-line/70">
                        <th scope="row" className="px-5 py-3 font-normal text-ink-soft">
                          {label}
                        </th>
                        {cells.map((c, i) => (
                          <td key={i} className={c === "—" ? "px-5 py-3 text-ink-muted" : "px-5 py-3 text-ink"}>
                            {c === "—" ? <span aria-label="Not included">—</span> : c}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

const panels: { id: LabPanelId; note: string }[] = [
  { id: "general", note: "Everyday baseline" },
  { id: "enhanced", note: "Deeper read" },
  { id: "advanced", note: "Full risk picture" },
  { id: "exclusive", note: "Advanced plus" },
];

/** The Path-Lab panels as cards, then the executive check-up across the full width. */
export function Screening() {
  const exec = labPanels.executive;
  return (
    <Section id="screening" labelledBy="screening-heading">
      <SectionHeading id="screening-heading" eyebrow="Path-Lab screening" title="Screening that is planned, not improvised." intro="Five diagnostic categories, run through associated laboratory partners and always in line with medical advice. Your pack decides how deep the panel goes." />
      <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {panels.map(({ id, note }) => {
          const panel = labPanels[id];
          return (
            <li key={id} id={`lab-${id}`} data-card className="scroll-mt-24">
              <div className="card-live group/card h-full rounded-2xl border border-line bg-surface p-6">
                <h3 className="type-h3">{panel.name.replace(" lab screening", "")}</h3>
                <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-green-700">{note}</p>
                <span aria-hidden className="mt-4 block h-px w-6 bg-green-600/40 transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover/card:w-14 group-hover/card:bg-green-700" />
                <ul className="mt-4 space-y-1.5">
                  {panel.groups.flatMap((g) => g.tests).map((t) => (
                    <li key={t} className="flex gap-2 text-sm text-ink-soft">
                      <span aria-hidden className="mt-[0.55em] size-1 shrink-0 rounded-full bg-green-600" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </RevealGroup>

      {/* The executive check-up as an open row under the panels, not another card. */}
      <div id="lab-executive" className="mt-14 grid scroll-mt-24 gap-8 border-t border-line pt-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)] lg:gap-12">
        <div>
          <h3 className="type-h3">{exec.name}</h3>
          <p className="mt-1 text-sm text-green-700">Included with Platinum Care and Complete Care</p>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">A comprehensive panel across laboratory work, imaging, and cardiac and respiratory evaluation, coordinated through associated healthcare facilities.</p>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {exec.groups.map((g) => (
            <div key={g.title}>
              <h4 className="eyebrow">{g.title}</h4>
              <ul className="mt-3 space-y-1.5">
                {g.tests.map((t) => (
                  <li key={t} className="flex gap-2 text-sm text-ink-soft">
                    <span aria-hidden className="mt-[0.55em] size-1 shrink-0 rounded-full bg-green-600" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-10 text-xs text-ink-muted">Actual investigations depend on clinical indication, individual risk factors and the treating professional’s advice. These panels are screening menus, not a list every member must complete.</p>
    </Section>
  );
}

/** What the fee does not cover, with the service clarification. */
export function Exclusions() {
  return (
    <Section tone="ivory" labelledBy="exclusions-heading">
      <SectionHeading id="exclusions-heading" eyebrow="Clear boundaries" title="What a membership does not cover." intro="Being straightforward about limits is part of the service. These are outside the standard fee unless a pack says otherwise or it is agreed in writing." />
      <ul className="mt-10 grid gap-x-10 sm:grid-cols-2">
        {exclusions.map((x) => (
          <li key={x} className="flex gap-3 border-b border-line py-3.5 text-[15px] text-ink-soft">
            <span aria-hidden className="mt-[0.6em] size-1 shrink-0 rounded-full bg-ink-muted" />
            {x}
          </li>
        ))}
      </ul>
      <div className="mt-10 rounded-2xl border border-line bg-surface p-6">
        <p className="eyebrow">An important service clarification</p>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{clarification}</p>
      </div>
    </Section>
  );
}
