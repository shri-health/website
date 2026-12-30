import { features, hospitals, team, year } from "@/content/hmaas";
import { RevealGroup } from "@/components/motion/RevealGroup";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import { PartnerLogos } from "./PartnerLogos";

/** The year's schedule on a dark section: how often, what it is, and what happens. */
export function YearSchedule() {
  return (
    <Section tone="dark" labelledBy="year-heading">
      <SectionHeading id="year-heading" eyebrow={year.eyebrow} title={year.title} intro={year.intro} onDark />
      <ol className="mt-12 border-b border-white/10">
        {year.rows.map((r) => (
          <li key={r.when} className="grid gap-2 border-t border-white/10 py-6 md:grid-cols-[9rem_minmax(0,1fr)_minmax(0,1.3fr)] md:gap-6">
            <p className="pt-1 text-[11px] uppercase tracking-[0.2em] text-green-300">{r.when}</p>
            <h3 className="type-h3">{r.title}</h3>
            <ul className="space-y-1.5">
              {r.points.map((p) => (
                <li key={p} className="flex gap-2.5 text-[15px] text-white/70">
                  <span aria-hidden className="mt-[0.6em] size-1 shrink-0 rounded-full bg-green-600" />
                  {p}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-sm text-white/50">{year.note}</p>
    </Section>
  );
}

/** Everything in a membership, as a two-column list with hairlines. */
export function Features() {
  const items = features.groups.flatMap((g) => g.items);
  return (
    <Section labelledBy="features-heading">
      <SectionHeading id="features-heading" eyebrow={features.eyebrow} title={features.title} intro={features.intro} />
      <ul className="mt-12 grid gap-x-10 sm:grid-cols-2">
        {items.map((it) => (
          <li key={it} className="flex gap-3 border-b border-line py-3.5 text-[15px] text-ink-soft">
            <svg aria-hidden viewBox="0 0 16 16" className="mt-1 size-3.5 shrink-0 text-green-700" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="m3 8.5 3 3 7-7" />
            </svg>
            {it}
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** The team: heading on the left, every role in a two-column grid on the right. */
export function Team() {
  return (
    <Section id="team" labelledBy="team-heading">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <SectionHeading id="team-heading" eyebrow={team.eyebrow} title={team.title} intro={team.intro} />
        <ul className="grid gap-x-8 sm:grid-cols-2">
          {team.roles.map((r) => (
            <li key={r.title} className="border-t border-line py-5">
              <h3 className="type-h3 text-lg">{r.title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{r.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/** Partner hospitals: three cards, then the one-point-of-contact panel. */
export function Hospitals({ detailed }: { detailed?: boolean }) {
  return (
    <Section id="hospitals" labelledBy="hospitals-heading">
      <SectionHeading id="hospitals-heading" eyebrow={hospitals.eyebrow} title={hospitals.title} intro={hospitals.intro} />
      <div className="mt-12 border-y border-line py-8">
        <PartnerLogos />
      </div>
      <RevealGroup className="mt-12 grid gap-5 md:grid-cols-3">
        {hospitals.points.map((p) => (
          <li key={p.title} data-card>
            <div className="card-live group/card h-full rounded-2xl border border-line bg-ivory/40 p-6 hover:bg-surface">
              <span aria-hidden className="block h-px w-6 bg-green-600/40 transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover/card:w-14 group-hover/card:bg-green-700" />
              <h3 className="type-h3 mt-4">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{p.body}</p>
            </div>
          </li>
        ))}
      </RevealGroup>

      {detailed ? (
        <div className="mt-5 overflow-hidden rounded-2xl bg-green-700 text-white">
          <div className="grid gap-8 p-8 sm:p-10 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:gap-12">
            <div>
              <p className="eyebrow text-green-300">One point of contact</p>
              <h3 className="mt-3 text-2xl leading-snug">{hospitals.contact.title}</h3>
              <p className="mt-4 text-[15px] leading-relaxed text-white/75">{hospitals.contact.body}</p>
            </div>
            <ul className="space-y-3 self-center md:border-l md:border-white/15 md:pl-10">
              {hospitals.contact.steps.map((s) => (
                <li key={s} className="flex gap-3 text-[15px]">
                  <span aria-hidden className="mt-[0.6em] size-1 shrink-0 rounded-full bg-green-300" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
          <p className="border-t border-white/15 px-8 py-4 text-xs text-white/60 sm:px-10">{hospitals.note}</p>
        </div>
      ) : (
        <div className="mt-10">
          <ButtonLink href="/team" size="lg" variant="outline">
            Team and partner hospitals
          </ButtonLink>
        </div>
      )}
    </Section>
  );
}
