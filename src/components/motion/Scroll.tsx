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

/**
 * Steps with a line that draws itself as you scroll; each step lights up as
 * the line reaches it, and a pinned photo beside the list changes to match.
 */
export function StepTimeline({ steps }: { steps: { title: string; body: string; img: string; alt: string; position?: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const root = ref.current!;
      const line = root.querySelector<HTMLElement>("[data-line]");
      const items = root.querySelectorAll<HTMLElement>("[data-step]");
      const photos = root.querySelectorAll<HTMLElement>("[data-photo]");
      const set = (active: number) => {
        items.forEach((el, i) => el.toggleAttribute("data-on", i <= active));
        photos.forEach((el, i) => {
          el.style.opacity = i === active ? "1" : "0";
          el.style.transform = i === active ? "scale(1)" : "scale(1.06)";
        });
      };
      if (prefersReducedMotion()) {
        set(steps.length - 1);
        if (line) line.style.transform = "scaleY(1)";
        return;
      }
      set(0);
      gsap.fromTo(line, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: root.querySelector("[data-list]"), start: "top 60%", end: "bottom 60%", scrub: true } });
      items.forEach((el, i) => gsap.timeline({ scrollTrigger: { trigger: el, start: "top 60%", end: "bottom 60%", onEnter: () => set(i), onEnterBack: () => set(i) } }));
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className="mt-16 grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
      <ol data-list className="relative">
        <span aria-hidden className="absolute bottom-6 left-[1.35rem] top-6 w-px bg-line" />
        <span aria-hidden data-line className="absolute bottom-6 left-[1.35rem] top-6 w-px origin-top bg-green-700" />
        {steps.map((s, i) => (
          <li key={s.title} data-step className="group relative flex gap-7 pb-16 last:pb-0 lg:min-h-[13rem]">
            <span className="relative z-10 grid size-11 shrink-0 place-items-center rounded-full border border-line bg-surface text-lg tabular-nums text-ink-muted transition-colors duration-500 group-data-[on]:border-green-700 group-data-[on]:bg-green-700 group-data-[on]:text-white">
              {i + 1}
            </span>
            <div className="pt-1.5 opacity-45 transition-opacity duration-500 group-data-[on]:opacity-100">
              <h3 className="type-h3">{s.title}</h3>
              <p className="mt-2 max-w-sm text-lg text-ink-soft">{s.body}</p>
              <div className="relative mt-6 aspect-[4/3] overflow-hidden rounded-md lg:hidden">
                <Image src={s.img} alt={s.alt} fill sizes="100vw" className="object-cover" style={{ objectPosition: s.position ?? "center" }} />
              </div>
            </div>
          </li>
        ))}
      </ol>
      <div className="hidden lg:block">
        <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-lg bg-ivory-2">
          {steps.map((s) => (
            <Image key={s.img} data-photo src={s.img} alt={s.alt} fill sizes="45vw" className="object-cover transition-[opacity,transform] duration-700 ease-out" style={{ objectPosition: s.position ?? "center", opacity: 0 }} />
          ))}
        </div>
      </div>
    </div>
  );
}

/** A heart-rate trace that draws itself across as it scrolls into view, then keeps a soft pulse. */
export function PulseLine({ className }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const path = ref.current!.querySelector<SVGPathElement>("[data-trace]")!;
      const len = path.getTotalLength();
      gsap.fromTo(path, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 2.2, ease: "power2.inOut", scrollTrigger: { trigger: ref.current, start: "top 80%", once: true } });
      gsap.to(ref.current!.querySelector("[data-dot]"), { scale: 1.8, opacity: 0, transformOrigin: "center", duration: 1.1, repeat: -1, ease: "power1.out" });
    },
    { scope: ref },
  );
  return (
    <svg ref={ref} viewBox="0 0 600 160" className={cn("w-full", className)} fill="none" aria-hidden>
      <path d="M0 80h600" stroke="currentColor" strokeOpacity=".12" />
      <path data-trace d="M0 80h120l14-22 12 22h40l10-60 16 118 14-58h50l12-16 12 16h60l10-60 16 118 14-58h50l12-16 12 16h96" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="600" cy="80" r="5" fill="currentColor" />
      <circle data-dot cx="600" cy="80" r="5" fill="currentColor" />
    </svg>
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
