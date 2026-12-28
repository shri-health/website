"use client";

import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { gsap, prefersReducedMotion, useGSAP } from "./gsap";

/**
 * Scroll motion for inner pages. Each piece does one job; pick the one that
 * suits the content rather than putting the same fade on everything.
 * All of them render their final state for reduced-motion visitors.
 */

/** Children marked `data-stagger` rise in one after another when the group scrolls into view. */
export function Stagger({ children, className, as: Tag = "div", y = 36, each = 0.09 }: { children: ReactNode; className?: string; as?: "div" | "ul" | "ol" | "dl"; y?: number; each?: number }) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const items = ref.current?.querySelectorAll("[data-stagger]");
      if (!items?.length) return;
      gsap.fromTo(items, { y, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, ease: "expo.out", stagger: each, scrollTrigger: { trigger: ref.current, start: "top 82%", once: true } });
    },
    { scope: ref },
  );
  return (
    <Tag ref={ref as never} className={className}>
      {children}
    </Tag>
  );
}

/**
 * A photo that is unveiled by a rising mask as it enters, then drifts slightly
 * slower than the page (parallax) while you scroll past it.
 */
export function ImageReveal({ src, alt, className, imgClassName, position, sizes = "(min-width: 1024px) 50vw, 100vw", drift = 10, priority, radius = "2rem" }: { src: string; alt: string; className?: string; imgClassName?: string; position?: string; sizes?: string; drift?: number; priority?: boolean; radius?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const img = ref.current?.querySelector("img");
      if (!img) return;
      gsap.fromTo(ref.current, { clipPath: `inset(18% 0% 0% 0% round ${radius})` }, { clipPath: `inset(0% 0% 0% 0% round ${radius})`, duration: 1.3, ease: "expo.out", scrollTrigger: { trigger: ref.current, start: "top 85%", once: true } });
      gsap.fromTo(img, { scale: 1.18 }, { scale: 1.06, duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: ref.current, start: "top 85%", once: true } });
      if (drift) gsap.fromTo(img, { yPercent: -drift / 2 }, { yPercent: drift / 2, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={cn("relative overflow-hidden rounded-lg bg-ivory-2", className)}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={cn("object-cover", imgClassName)} style={{ objectPosition: position ?? "center" }} />
    </div>
  );
}

type Step = { title: string; body: string; points: string[]; img?: string; alt: string; position?: string };

const deck = [
  "bg-ivory-2 text-ink",
  "bg-green-800 text-white",
  "bg-butter text-ink",
  "bg-surface text-ink border border-line",
];

/**
 * Steps as a deck of cards: each card pins near the top while the next one
 * slides up over it; the card underneath shrinks and dims a little. All cards
 * share one height and the list ends with some room, so the last card can
 * stick too: the deck settles into an even pile before it scrolls away. The dim
 * is an overlay's opacity, not a CSS filter: filters repaint the whole card
 * every frame, and tweening one from "none" can start it at brightness(0).
 */
export function StackSteps({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLOListElement>(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const cards = ref.current!.querySelectorAll<HTMLElement>("[data-card]");
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        const st = { trigger: next, start: "top bottom", end: "top 20%", scrub: true };
        gsap.fromTo(card.querySelector("[data-face]"), { scale: 1 }, { scale: 0.93, ease: "none", scrollTrigger: st });
        gsap.fromTo(card.querySelector("[data-shade]"), { opacity: 0 }, { opacity: 0.16, ease: "none", scrollTrigger: st });
      });
    },
    { scope: ref },
  );
  return (
    <ol ref={ref} className="mt-16 pb-[14svh]">
      {steps.map((s, i) => (
        <li key={s.title} data-card className="sticky mb-6 last:mb-0" style={{ top: `calc(6.5rem + ${i * 1.25}rem)` }}>
          <div data-face className={cn("relative flex h-[min(34rem,calc(100svh-12.5rem))] origin-top flex-col overflow-hidden rounded-lg will-change-transform lg:grid lg:h-[min(34rem,72svh)] lg:grid-cols-[1fr_1.05fr]", deck[i % deck.length])}>
            <div className="flex shrink-0 flex-col p-6 sm:p-12 lg:shrink">
              <span className={cn("text-[3.5rem] leading-none tracking-[-0.05em] sm:text-[5rem] lg:text-[7rem]", i === 1 ? "text-white/25" : "text-green-700/20")}>{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 text-[clamp(1.6rem,1.3rem+1.4vw,2.6rem)] leading-tight tracking-[-0.02em] sm:mt-6 lg:mt-auto">{s.title}</h3>
              <p className={cn("mt-3 max-w-md text-lg", i === 1 ? "text-white/75" : "text-ink-soft")}>{s.body}</p>
              <ul className="mt-5 flex flex-wrap gap-2 sm:mt-6">
                {s.points.map((pt) => (
                  <li key={pt} className={cn("rounded-full px-4 py-2 text-[0.95rem]", i === 1 ? "bg-white/10" : "bg-white/70 shadow-[inset_0_0_0_1px_var(--color-line)]")}>
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
            {s.img ? (
              // On phones the photo leads the card, so it's seen before the next card slides over.
              <div className="relative order-first min-h-0 flex-1 lg:order-none">
                <Image src={s.img} alt={s.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" style={{ objectPosition: s.position ?? "center" }} />
              </div>
            ) : (
              // Until the step's photo is added: a quiet tinted panel instead of a broken image.
              <div aria-hidden className={cn("hidden lg:block", i === 1 ? "bg-green-700" : "bg-green-700/[0.06]")} />
            )}
            <div data-shade aria-hidden className="pointer-events-none absolute inset-0 bg-ink opacity-0" />
          </div>
        </li>
      ))}
    </ol>
  );
}

/** The "year of care" chart building itself: each row's bar grows and its visit marks pop in, left to right. */
export function YearBuild({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      ref.current!.querySelectorAll<HTMLElement>("[data-row]").forEach((row, r) => {
        const st = { trigger: row, start: "top 88%", once: true };
        gsap.fromTo(row.querySelectorAll("[data-bar]"), { scaleX: 0 }, { scaleX: 1, transformOrigin: "left center", duration: 1.1, ease: "power3.inOut", delay: r * 0.05, scrollTrigger: st });
        gsap.fromTo(row.querySelectorAll("[data-mark]"), { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.45, ease: "back.out(2.4)", stagger: { amount: 0.9 }, delay: 0.15 + r * 0.05, scrollTrigger: st });
      });
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
