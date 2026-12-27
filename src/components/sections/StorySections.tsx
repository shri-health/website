"use client";

import { useRef, useState } from "react";
import { cadence, features, problems, process, solution, vision } from "@/content/hmaas";
import { cn } from "@/lib/cn";
import { Label } from "@/components/ui/Label";
import { gsap, prefersReducedMotion, useGSAP } from "@/components/motion/gsap";
import { RevealText } from "@/components/motion/RevealText";
import { ScrollWords, SpotlightCard } from "@/components/motion/Interactive";

/* ------------------------------------------------------------------ Vision */

/** Why Shri Health exists. The quote lights up word by word as you scroll. */
export function Vision() {
  return (
    <section aria-labelledby="vision-heading" className="bg-ivory py-24 lg:py-36">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div>
          <Label>Our vision</Label>
          <RevealText id="vision-heading" text={vision.title} className="type-h2 mt-6" />
        </div>
        <div className="lg:pt-14">
          {vision.body.map((p) => (
            <p key={p} className="mb-5 max-w-2xl text-lg text-ink-soft">
              {p}
            </p>
          ))}
          <ScrollWords as="blockquote" text={`“${vision.quote}”`} className="mt-10 border-l-2 border-gold-500 pl-6 font-display text-[clamp(1.6rem,1.1rem+1.6vw,2.6rem)] font-medium leading-[1.1] tracking-[-0.03em]" />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Problem */

/** Five reasons care fails today. Each row fills dark as the cursor (or keyboard focus) passes over it. */
export function Problems() {
  return (
    <section aria-labelledby="problem-heading" className="bg-surface py-24 lg:py-32">
      <div className="container-page">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <Label>The problem</Label>
            <RevealText id="problem-heading" text="Health gets attention only when it’s already a crisis." className="type-h2 mt-6 max-w-2xl" />
          </div>
          <p className="max-w-md text-lg text-ink-soft lg:justify-self-end">Most families will recognise at least one of these.</p>
        </div>
        <ol className="mt-16 border-t border-ink/15">
          {problems.map((p, i) => (
            <li key={p.title} tabIndex={0} className="group relative grid gap-3 overflow-hidden border-b border-ink/15 px-2 py-8 outline-none sm:grid-cols-[4rem_1fr_1.2fr] sm:items-baseline sm:gap-8 lg:py-10">
              <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-green-800 transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-y-100 group-focus-visible:scale-y-100" />
              <span className="relative font-mono text-sm tabular-nums text-gold-700 transition-colors group-hover:text-gold-300 group-focus-visible:text-gold-300">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="relative font-display text-[clamp(1.6rem,1.1rem+1.6vw,2.6rem)] font-medium leading-none tracking-[-0.035em] transition-colors group-hover:text-ivory group-focus-visible:text-ivory">{p.title}</h3>
              <p className="relative max-w-lg text-ink-soft transition-colors group-hover:text-white/75 group-focus-visible:text-white/75">{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Solution and process */

/** The answer, then how it starts. A line draws through the three steps as you scroll. */
export function SolutionProcess() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo("[data-line]", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: "[data-steps]", start: "top 75%", end: "bottom 55%", scrub: 0.6 } });
      gsap.utils.toArray<HTMLElement>("[data-step-card]").forEach((el, i) => {
        gsap.fromTo(el, { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, ease: "expo.out", delay: i * 0.08, scrollTrigger: { trigger: el, start: "top 85%", once: true } });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="solution-heading" className="bg-green-900 py-24 text-ivory lg:py-32">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <Label onDark>The solution</Label>
            <RevealText id="solution-heading" text={solution.title} className="type-h2 mt-6" />
          </div>
          <ul className="divide-y divide-white/12 border-y border-white/12">
            {solution.points.map((p) => (
              <li key={p} className="flex gap-4 py-4 text-white/80">
                <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-gold-300" />
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-24">
          <Label onDark>How it starts</Label>
          <div data-steps className="relative mt-10">
            <span aria-hidden className="absolute left-0 right-0 top-6 hidden h-px bg-white/15 md:block" />
            <span aria-hidden data-line className="absolute left-0 right-0 top-6 hidden h-px origin-left bg-gold-300 md:block" />
            <ol className="relative grid gap-10 md:grid-cols-3 md:gap-8">
              {process.map((s, i) => (
                <li key={s.title} data-step-card>
                  <span className="grid size-12 place-items-center rounded-full bg-green-900 font-mono text-sm text-gold-300 ring-1 ring-gold-300/60">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-6 font-display text-2xl font-medium tracking-[-0.03em]">{s.title}</h3>
                  <p className="mt-3 max-w-sm text-white/70">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Cadence */

/** What happens at each interval. Tabs from Day 7 to Day 365; the indicator slides between them. */
export function Cadence() {
  const [i, setI] = useState(0);
  const c = cadence[i];
  return (
    <section aria-labelledby="cadence-heading" className="bg-ivory py-24 lg:py-32">
      <div className="container-page">
        <Label>Rhythm of care</Label>
        <RevealText id="cadence-heading" text="From week one to year one." className="type-h2 mt-6 max-w-3xl" />

        <div className="mt-14 grid gap-6 lg:grid-cols-[20rem_1fr]">
          <div role="tablist" aria-label="How often" aria-orientation="vertical" className="relative flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-l lg:border-ink/15">
            <span aria-hidden className="absolute -left-px top-0 hidden w-0.5 bg-ink transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] lg:block" style={{ height: `${100 / cadence.length}%`, transform: `translateY(${i * 100}%)` }} />
            {cadence.map((x, k) => (
              <button
                key={x.id}
                role="tab"
                type="button"
                aria-selected={k === i}
                aria-controls="cadence-panel"
                onClick={() => setI(k)}
                className={cn("shrink-0 rounded-sm px-4 py-3 text-left transition-colors lg:rounded-none lg:px-6 lg:py-4", k === i ? "bg-ink text-ivory lg:bg-transparent lg:text-ink" : "text-ink-muted ring-1 ring-ink/10 hover:text-ink lg:ring-0")}
              >
                <span className="type-label block font-mono opacity-70">{x.tag}</span>
                <span className="mt-1 block font-display text-xl font-medium tracking-[-0.02em]">{x.label}</span>
              </button>
            ))}
          </div>

          <div id="cadence-panel" role="tabpanel" aria-live="polite" className="rounded-lg bg-surface p-7 ring-1 ring-ink/10 sm:p-10">
            <div className="flex items-baseline justify-between">
              <h3 className="font-display text-[clamp(2rem,1.4rem+2vw,3.2rem)] font-medium tracking-[-0.04em]">{c.label}</h3>
              <span className="type-label font-mono text-gold-700">
                {String(i + 1).padStart(2, "0")} / {String(cadence.length).padStart(2, "0")}
              </span>
            </div>
            <ul key={c.id} className="mt-8 grid gap-px overflow-hidden rounded-md bg-ink/10 sm:grid-cols-2">
              {c.checks.map((x, k) => (
                <li key={x} className="flex items-center gap-3 bg-surface px-5 py-4 motion-safe:animate-[rise_.5s_cubic-bezier(.22,1,.36,1)_both]" style={{ animationDelay: `${k * 45}ms` }}>
                  <span aria-hidden className="size-1.5 rounded-full bg-green-600" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Features */

/** Your health command centre: a bento grid with a cursor spotlight on each tile. */
export function Features() {
  const span = { lg: "md:col-span-2 md:row-span-2", md: "md:col-span-2", sm: "" } as const;
  return (
    <section aria-labelledby="features-heading" className="bg-surface py-24 lg:py-32">
      <div className="container-page">
        <Label>What’s included</Label>
        <RevealText id="features-heading" text="Your personal health command centre." className="type-h2 mt-6 max-w-3xl" />
        <div className="mt-14 grid auto-rows-[minmax(13rem,auto)] gap-3 md:grid-cols-4">
          {features.map((f, k) => (
            <SpotlightCard key={f.title} tilt={3} className={cn("rounded-lg", span[f.size], k === 0 ? "bg-green-800 text-ivory" : "bg-ivory ring-1 ring-ink/10")}>
              <div className="flex h-full flex-col justify-between p-7">
                <span className={cn("font-mono text-sm", k === 0 ? "text-gold-300" : "text-gold-700")}>{String(k + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className={cn("font-display font-medium tracking-[-0.03em]", k === 0 ? "text-[clamp(2rem,1.4rem+2vw,3.4rem)] leading-none" : "text-2xl")}>{f.title}</h3>
                  <p className={cn("mt-3 max-w-md", k === 0 ? "text-white/75 text-lg" : "text-ink-soft")}>{f.body}</p>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
