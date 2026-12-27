import { careRhythm, type CareRhythm } from "@/content/care";
import { Section, SectionHeading } from "@/components/ui/Section";
import { YearBuild } from "@/components/motion/Scroll";

const MONTHS = 12;

/** Positions (0–1) of each event across one year. */
function marks(perYear: number) {
  return Array.from({ length: perYear }, (_, i) => (i + 0.5) / perYear);
}

/**
 * A year of care drawn as a chart: one row per kind of care, one mark per
 * visit or review. Shows at a glance how often someone is looking after you.
 */
export function YearAtAGlance({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  return (
    <Section tone="surface" labelledBy="year-heading">
      <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end">
        {headingLevel === "h1" ? <h1 id="year-heading" className="type-hero">A year of care, visit by visit</h1> : <SectionHeading id="year-heading" title="A year of care, visit by visit" />}
        <p className="measure text-lg text-ink-soft lg:justify-self-end">
          Small, regular checks, so nothing waits a year to be noticed.
        </p>
      </div>

      <YearBuild className="mt-16 rounded-lg border border-line bg-ivory p-5 sm:p-8 lg:p-10">
        <div aria-hidden className="mb-4 hidden grid-cols-[17rem_1fr_9rem] gap-8 text-sm text-ink-muted lg:grid">
          <span />
          <span className="grid grid-cols-12">
            {Array.from({ length: MONTHS }, (_, i) => (
              <span key={i} className="border-l border-line pl-2">
                Month {i + 1}
              </span>
            ))}
          </span>
          <span className="text-right">In a year</span>
        </div>
        <ul className="divide-y divide-line">
          {careRhythm.map((row) => (
            <Row key={row.id} row={row} />
          ))}
        </ul>
      </YearBuild>
    </Section>
  );
}

function Row({ row }: { row: CareRhythm }) {
  return (
    <li data-row className="grid gap-x-8 gap-y-3 py-6 lg:grid-cols-[17rem_1fr_9rem] lg:items-center">
      <div>
        <h3 className="type-h3">{row.label}</h3>
        <p className="text-ink-soft">{row.cadence}</p>
      </div>

      <div aria-hidden className="relative h-6">
        <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-line-strong" />
        {row.perYear === null ? (
          <div data-bar className="absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 rounded-full bg-gradient-to-r from-green-600 via-green-700 to-green-600" />
        ) : (
          marks(row.perYear).map((x, i) => (
            <span
              key={i}
              data-mark
              className={
                row.perYear! >= 36
                  ? "absolute top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-600"
                  : row.perYear! >= 12
                    ? "absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-700"
                    : "absolute top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-surface bg-gold-500"
              }
              style={{ left: `${x * 100}%` }}
            />
          ))
        )}
      </div>

      <p className="flex items-baseline gap-2 lg:block lg:text-right">
        <span className="font-display text-2xl tabular-nums">{row.perYear ?? "Daily"}</span>
        <span className="text-ink-soft lg:block">{row.outcome}</span>
      </p>
    </li>
  );
}
