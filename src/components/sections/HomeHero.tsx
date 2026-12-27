import { site } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";
import { Marquee } from "@/components/motion/Interactive";

const stats = [
  { value: "24/7", label: "Health Manager" },
  { value: "3×", label: "Nurse visits a month" },
  { value: "365", label: "Days looked after" },
];

const services = ["Health Manager on call", "Nurse visits at home", "Doctor consultations", "Lab tests at home", "Screenless health band", "Reports in plain words", "24-hour hospital help"];

/**
 * Hero: big type, the three numbers that matter, and a calm health card on
 * the right showing what members see. Deliberately still, no animation.
 */
export function HomeHero() {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden bg-ivory pt-16">
      {/* Faint grid, the only decoration */}
      <div aria-hidden className="pointer-events-none absolute inset-0 [background-image:linear-gradient(var(--color-line)_1px,transparent_1px),linear-gradient(90deg,var(--color-line)_1px,transparent_1px)] [background-size:72px_72px] opacity-40 [mask-image:linear-gradient(to_bottom,#000,transparent_85%)]" />

      <div className="container-page relative grid gap-14 pb-16 pt-16 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:pb-20 lg:pt-24">
        <div>
          <Label>Health care at home, {site.serviceArea}</Label>
          <h1 id="hero-heading" className="type-hero mt-8">
            Your health,
            <br />
            looked after
            <br />
            <span className="text-green-700">all year.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg text-ink-soft">
            A personal health team of doctors, nurses, nutritionists and partner labs, joined up by a screenless health band. We don’t just give you a report. We stay with you all year.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/contact#enquiry" size="lg">
              Book a home visit
            </ButtonLink>
            <ButtonLink href="/plans" size="lg" variant="secondary" arrow={false}>
              See plans
            </ButtonLink>
          </div>
          <dl className="mt-14 grid max-w-xl grid-cols-3 border-t border-ink/15">
            {stats.map((s) => (
              <div key={s.label} className="border-r border-ink/15 pr-4 pt-5 last:border-r-0 [&:not(:first-child)]:pl-4">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block font-display text-[clamp(2rem,1.4rem+2vw,3.2rem)] font-medium leading-none tracking-[-0.04em]">{s.value}</span>
                  <span className="type-label mt-2 block text-ink-muted">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <HealthCard />
      </div>

      <div className="relative border-y border-ink/15 bg-surface py-5">
        <Marquee speed={50}>
          {services.map((s) => (
            <span key={s} className="type-label flex items-center gap-6 whitespace-nowrap px-6 text-ink">
              {s}
              <span aria-hidden className="size-1.5 rotate-45 bg-gold-500" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

/** A still picture of a member's day in the app: real-looking, clearly labelled as an example. */
function HealthCard() {
  return (
    <figure className="relative mx-auto w-full max-w-md lg:mx-0 lg:justify-self-end" aria-label="Example of a member’s health summary">
      <div className="rounded-lg bg-surface p-6 shadow-panel ring-1 ring-ink/10 sm:p-8">
        <div className="flex items-center justify-between">
          <p className="type-label text-ink-muted">Today, Thursday</p>
          <p className="type-label rounded-sm bg-green-50 px-2 py-1 text-green-700">All steady</p>
        </div>
        <p className="mt-5 font-display text-3xl font-medium tracking-[-0.03em]">Ramesh ji, 72</p>
        <dl className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-md bg-ink/10">
          {[
            ["Heart rate", "72", "bpm"],
            ["Blood pressure", "124/80", "mmHg"],
            ["Sleep", "7h 10m", "last night"],
            ["Steps", "4,210", "today"],
          ].map(([k, v, u]) => (
            <div key={k} className="bg-surface p-4">
              <dt className="type-label text-ink-muted">{k}</dt>
              <dd className="mt-2 font-display text-2xl font-medium tracking-[-0.03em]">
                {v} <span className="text-sm font-normal text-ink-muted">{u}</span>
              </dd>
            </div>
          ))}
        </dl>
        <svg viewBox="0 0 300 60" className="mt-6 w-full text-green-700" aria-hidden>
          <path d="M0 34 H70 L82 18 L96 50 L108 26 L118 34 H190 L202 20 L214 46 L224 30 L232 34 H300" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        </svg>
        <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-5">
          <div>
            <p className="type-label text-ink-muted">Next nurse visit</p>
            <p className="mt-1 font-medium">Saturday, 10:00 am</p>
          </div>
          <p className="type-label text-gold-700">Example</p>
        </div>
      </div>
    </figure>
  );
}
