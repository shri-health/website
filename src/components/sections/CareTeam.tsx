import { careTeam, healthManager } from "@/content/care";
import { Section } from "@/components/ui/Section";
import { ImageReveal, Stagger } from "@/components/motion/Scroll";

/** The people behind the service. The Health Manager leads, so they lead the layout too. */
export function CareTeam() {
  return (
    <Section labelledBy="team-heading">
      <div className="grid gap-16 lg:grid-cols-[5fr_7fr] lg:gap-24">
        <div>
          <h2 id="team-heading" className="type-h2">
            The same few people, every time
          </h2>
          <p className="measure mt-6 text-lg text-ink-soft">One small team that knows your history.</p>
          <div className="mt-10 grid grid-cols-2 gap-3">
            <ImageReveal src="/images/photos/team-nurse.webp" alt="A smiling nurse from the care team" position="center" className="row-span-2 aspect-[3/5]" sizes="(min-width: 1024px) 18vw, 50vw" drift={14} />
            <ImageReveal src="/images/photos/team-nutritionist.webp" alt="A nutritionist going through a meal plan with an older woman" position="40% center" className="aspect-square" sizes="(min-width: 1024px) 18vw, 50vw" drift={6} />
            <ImageReveal src="/images/photos/team-psychologist.webp" alt="A psychologist listening to an older woman" position="8% center" className="aspect-square" sizes="(min-width: 1024px) 18vw, 50vw" drift={8} />
          </div>
        </div>

        <Stagger>
          <div data-stagger className="rounded-lg bg-green-800 p-8 text-white sm:p-10">
            <h3 className="type-h3 text-gold-300">{healthManager.role}</h3>
            <p className="mt-4 font-display text-[1.75rem] leading-snug sm:text-[2.1rem]">{healthManager.detail}</p>
          </div>
          <dl className="mt-4 grid gap-3 sm:grid-cols-2">
            {careTeam.map((m) => (
              <div key={m.role} data-stagger className="rounded-md border border-line bg-surface p-7">
                <dt className="type-h3">{m.role}</dt>
                <dd className="mt-2 text-ink-soft">{m.detail}</dd>
              </div>
            ))}
          </dl>
        </Stagger>
      </div>
    </Section>
  );
}
