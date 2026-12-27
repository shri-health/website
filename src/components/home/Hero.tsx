"use client";

import { useEffect, useRef } from "react";
import { hero } from "@/content/home";
import { ButtonLink } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";
import { gsap, prefersReducedMotion } from "@/components/motion/gsap";
import { Helix } from "./Helix";

const POOL = 8;

/**
 * Hero: a rounded mint panel with the ink helix on the right. Moving the
 * cursor across it leaves a short trail of pictures that pop in and fade.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const pool = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let last = { x: -999, y: -999 };
    let n = 0;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (Math.hypot(x - last.x, y - last.y) < 110) return;
      last = { x, y };
      const img = pool.current[n % POOL];
      if (!img) return;
      img.src = hero.trail[n % hero.trail.length];
      n++;
      gsap.killTweensOf(img);
      gsap.set(img, { x: x - 90, y: y - 110, zIndex: n });
      gsap
        .timeline()
        .fromTo(img, { autoAlpha: 0, scale: 0.6, rotate: gsap.utils.random(-9, 9) }, { autoAlpha: 1, scale: 1, duration: 0.35, ease: "back.out(1.6)" })
        .to(img, { autoAlpha: 0, scale: 0.85, y: y - 80, duration: 0.7, ease: "power2.in" }, "+=0.35");
    };
    el.addEventListener("pointermove", move);
    return () => el.removeEventListener("pointermove", move);
  }, []);

  return (
    <section ref={root} aria-labelledby="hero-heading" className="relative z-0 overflow-hidden rounded-b-lg bg-ivory">
      <Helix className="opacity-60 lg:opacity-100" />
      <div aria-hidden className="pointer-events-none absolute inset-0 z-10">
        {Array.from({ length: POOL }, (_, i) => (
          // Plain <img>: these are decorative, swapped on the fly, and already optimised WebP.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={i}
            ref={(e) => {
              pool.current[i] = e;
            }}
            alt=""
            className="invisible absolute left-0 top-0 h-[13.75rem] w-[11.25rem] rounded-sm object-cover shadow-[0_20px_40px_-20px_rgb(18_24_22/0.45)]"
          />
        ))}
      </div>

      <div className="relative z-20 mx-auto flex min-h-svh max-w-[90rem] flex-col px-4 pb-8 pt-36 sm:px-6 lg:px-10 lg:pt-44">
        <div className="max-w-[46rem]">
          <Label>{hero.eyebrow}</Label>
          <h1 id="hero-heading" className="type-hero mt-7">
            {hero.title}
          </h1>
          <p className="mt-8 max-w-[33rem] text-lg leading-relaxed text-ink-soft">{hero.body}</p>
        </div>

        <div className="mt-auto pt-16">
          <div className="border-t border-ink/10 pt-8 lg:flex lg:items-end lg:justify-between lg:gap-10">
            <div>
              <p className="flex items-center gap-4 text-[1.0625rem] text-green-700">
                {hero.trust}
                <span aria-hidden className="h-px w-12 bg-green-700/60" />
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink href="/contact#enquiry" size="lg">
                  Book a home visit
                </ButtonLink>
                <ButtonLink href="#services" size="lg" variant="soft">
                  Our services
                </ButtonLink>
              </div>
            </div>
            <ul className="mt-10 flex max-w-[32rem] flex-wrap justify-start gap-2.5 lg:mt-0 lg:justify-end">
              {hero.chips.map((c) => (
                <li key={c} className="rounded-full bg-surface/85 px-6 py-3 text-[1.0625rem] shadow-[inset_0_0_0_1px_var(--color-line)] backdrop-blur">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
