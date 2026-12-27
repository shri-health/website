"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion, useGSAP } from "@/components/motion/gsap";
import { Label } from "@/components/ui/Label";

const BandScene = dynamic(() => import("./BandScene"), { ssr: false });

const callouts = [
  { title: "Heart rate", body: "Day and night, resting and active.", side: "left", top: "24%" },
  { title: "Sleep", body: "How long, and how well.", side: "right", top: "30%" },
  { title: "Steps", body: "Compared with your own usual.", side: "left", top: "64%" },
  { title: "Nothing to press", body: "No screen. No buttons. Just wear it.", side: "right", top: "68%" },
] as const;

/**
 * Product moment for the screenless band. The section pins while you scroll:
 * the band turns, a giant line of type slides behind it, and callouts arrive
 * one at a time.
 */
export function BandShowcase() {
  const root = useRef<HTMLElement>(null);
  const progress = useRef(0);
  const [load, setLoad] = useState(false);
  const [reduced] = useState(() => prefersReducedMotion());

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setLoad(true), io.disconnect()), { rootMargin: "500px" });
    if (root.current) io.observe(root.current);
    return () => io.disconnect();
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=180%", pin: true, scrub: 0.6, onUpdate: (st) => (progress.current = st.progress) },
        });
        tl.fromTo("[data-band-type]", { xPercent: 10 }, { xPercent: -55, ease: "none", duration: 1 }, 0);
        gsap.utils.toArray<HTMLElement>("[data-callout]").forEach((el, i) => {
          tl.fromTo(el, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.12, ease: "power2.out" }, 0.12 + i * 0.18);
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="band-heading" className="relative h-svh overflow-hidden bg-ivory-2">
      {/* Giant line of type behind the band */}
      <p aria-hidden data-band-type className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 whitespace-nowrap font-display text-[22vw] leading-none tracking-tight text-ink/[0.06] lg:text-[16vw]">
        No screen. Just care. No screen. Just care.
      </p>

      <div className="container-page relative flex h-full flex-col pt-28 lg:pt-32">
        <div className="max-w-md">
          <Label>The band</Label>
          <h2 id="band-heading" className="type-h2 mt-5">
            Worn on the wrist. Watched by people.
          </h2>
        </div>

        <div className="relative mt-4 flex-1">
          <div className="absolute inset-0">{load && <BandScene progress={progress} reducedMotion={reduced} />}</div>
          <ul>
            {callouts.map((c) => (
              <li
                key={c.title}
                data-callout
                className={`absolute hidden max-w-[15rem] md:block ${c.side === "left" ? "left-[4%] text-right lg:left-[12%]" : "right-[4%] lg:right-[12%]"}`}
                style={{ top: c.top }}
              >
                <span className={`mb-3 block h-px w-24 bg-ink/30 ${c.side === "left" ? "ml-auto" : ""}`} />
                <p className="font-medium">{c.title}</p>
                <p className="text-sm text-ink-soft">{c.body}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Phones: callouts as a simple row under the band */}
        <ul className="mb-24 grid grid-cols-2 gap-x-6 gap-y-4 md:hidden">
          {callouts.map((c) => (
            <li key={c.title}>
              <p className="font-medium">{c.title}</p>
              <p className="text-sm text-ink-soft">{c.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
