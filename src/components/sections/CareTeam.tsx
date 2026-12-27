import { careTeam, healthManager } from "@/content/care";
import { Section } from "@/components/ui/Section";

/** The people behind the service. The Health Manager leads, so they lead the layout too. */
export function CareTeam() {
  return (
    <Section labelledBy="team-heading">
      <div className="grid gap-16 lg:grid-cols-[5fr_7fr] lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 id="team-heading" className="type-h2">
            The same few people, every time
          </h2>
          <p className="measure mt-6 text-lg text-ink-soft">You never have to explain your history twice. A small team knows you, led by one person you can always reach.</p>
        </div>

        <div>
          <div className="rounded-lg bg-green-800 p-8 text-white sm:p-10">
            <h3 className="type-h3 text-gold-300">{healthManager.role}</h3>
            <p className="mt-4 font-display text-[1.75rem] leading-snug sm:text-[2.1rem]">{healthManager.detail}</p>
          </div>
          <dl className="mt-4 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
            {careTeam.map((m) => (
              <div key={m.role} className="bg-surface p-7">
                <dt className="type-h3">{m.role}</dt>
                <dd className="mt-2 text-ink-soft">{m.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
