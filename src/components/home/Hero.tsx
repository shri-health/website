import { hero } from "@/content/hmaas";
import { ButtonLink } from "@/components/ui/Button";
import { Helix } from "./Helix";

/** Hero in the reference site's layout: the promise on the left, the flowing DNA on the right. */
export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden border-b border-line/70 bg-ivory">
      <Helix className="opacity-30 lg:opacity-100" />
      <div className="container-page relative py-16 lg:py-24">
        <div className="max-w-[34rem]">
          <span className="inline-flex items-center gap-2 rounded-full border border-green-700/20 bg-white/70 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-green-700">
            <span aria-hidden className="size-1.5 rounded-full bg-green-600" />
            {hero.eyebrow}
          </span>
          <h1 id="hero-heading" className="type-hero mt-6 text-ink">
            We don’t just give you a health report. <em className="text-green-700">We stay with you throughout the year.</em>
          </h1>
          <p className="mt-6 leading-relaxed text-ink-soft">{hero.body}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#enquiry" size="lg">
              Request a callback
            </ButtonLink>
            <ButtonLink href="/subscriptions" size="lg" variant="outline">
              See the subscriptions
            </ButtonLink>
          </div>
          <dl className="mt-12 grid gap-6 border-t border-line pt-6 sm:grid-cols-3">
            {hero.facts.map((f) => (
              <div key={f.label}>
                <dt className="text-[10px] uppercase tracking-[0.18em] text-ink-muted">{f.label}</dt>
                <dd className="mt-1 text-[15px] text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
