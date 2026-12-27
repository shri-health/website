"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { gsap, prefersReducedMotion, useGSAP } from "./gsap";

const finePointer = () => typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/** Pulls its child gently toward the cursor, then springs back. Mouse only. */
export function Magnetic({ children, strength = 0.28, className }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useGSAP(
    () => {
      const el = ref.current;
      if (!el || !finePointer() || prefersReducedMotion()) return;
      const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
      const y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        x((e.clientX - (r.left + r.width / 2)) * strength);
        y((e.clientY - (r.top + r.height / 2)) * strength);
      };
      const leave = () => (x(0), y(0));
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      };
    },
    { scope: ref },
  );
  return (
    <span ref={ref} className={cn("inline-block", className)}>
      {children}
    </span>
  );
}

/**
 * A surface that tracks the cursor: sets --mx/--my (for a spotlight glow) and
 * tilts a few degrees in 3D. Children can use the variables in their styles.
 */
export function SpotlightCard({ children, className, tilt = 5 }: { children: ReactNode; className?: string; tilt?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !finePointer() || prefersReducedMotion()) return;
    const rx = gsap.quickTo(el, "rotationX", { duration: 0.6, ease: "power3.out" });
    const ry = gsap.quickTo(el, "rotationY", { duration: 0.6, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      el.style.setProperty("--mx", `${px * 100}%`);
      el.style.setProperty("--my", `${py * 100}%`);
      ry((px - 0.5) * tilt);
      rx(-(py - 0.5) * tilt);
    };
    const leave = () => (rx(0), ry(0));
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    gsap.set(el, { transformPerspective: 900 });
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [tilt]);
  return (
    <div ref={ref} className={cn("group/spot relative will-change-transform [transform-style:preserve-3d]", className)}>
      {children}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{ background: "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgb(196 154 69 / 0.18), transparent 60%)" }}
      />
    </div>
  );
}

/** Endless horizontal strip. Pauses on hover; static for reduced motion. */
export function Marquee({ children, className, speed = 40 }: { children: ReactNode; className?: string; speed?: number }) {
  return (
    <div className={cn("group/mq flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]", className)}>
      {[0, 1].map((k) => (
        <div
          key={k}
          aria-hidden={k === 1}
          className="flex shrink-0 items-center motion-safe:animate-[marquee_var(--mq)_linear_infinite] group-hover/mq:[animation-play-state:paused]"
          style={{ ["--mq" as string]: `${speed}s` }}
        >
          {children}
        </div>
      ))}
    </div>
  );
}

/** Paragraph whose words light up one by one as it scrolls through the screen. */
export function ScrollWords({ text, className, as: Tag = "p" }: { text: string; className?: string; as?: "p" | "h2" | "blockquote" }) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const words = ref.current?.querySelectorAll("[data-w]");
      if (!words?.length) return;
      gsap.fromTo(words, { opacity: 0.14 }, { opacity: 1, ease: "none", stagger: 0.08, scrollTrigger: { trigger: ref.current, start: "top 80%", end: "bottom 45%", scrub: true } });
    },
    { scope: ref },
  );
  return (
    <Tag ref={ref as never} className={className}>
      {text.split(" ").map((w, i) => (
        <span key={i} data-w>
          {w}{" "}
        </span>
      ))}
    </Tag>
  );
}
