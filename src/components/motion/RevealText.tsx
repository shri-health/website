"use client";

import { useRef, type ElementType } from "react";
import { cn } from "@/lib/cn";
import { gsap, prefersReducedMotion, useGSAP } from "./gsap";

/**
 * Headline that rises word by word out of a mask when it scrolls into view.
 * The full text stays in the DOM as plain words, so it is readable by search
 * engines and screen readers before, during and after the animation.
 */
export function RevealText({ as: Tag = "h2", text, className, id, delay = 0 }: { as?: ElementType; text: string; className?: string; id?: string; delay?: number }) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const words = ref.current?.querySelectorAll<HTMLElement>("[data-w]");
      if (!words?.length) return;
      gsap.fromTo(
        words,
        { yPercent: 110, rotate: 3 },
        { yPercent: 0, rotate: 0, duration: 1.05, ease: "expo.out", stagger: 0.045, delay, scrollTrigger: { trigger: ref.current, start: "top 88%", once: true } },
      );
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} id={id} className={cn(className)}>
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <span data-w className="inline-block will-change-transform">
            {w}
            {" "}
          </span>
        </span>
      ))}
    </Tag>
  );
}
