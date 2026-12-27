"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "@/components/motion/gsap";

/**
 * Gentle inertial scrolling for mouse wheels, driven by GSAP's ticker so
 * scroll-scrubbed animations stay perfectly in sync. Touch keeps native
 * scrolling; reduced-motion visitors get no smoothing at all.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 0.9, anchors: { offset: -88 } });
    // Exposed so automated visual checks can jump to an exact scroll position.
    (window as Window & { __lenis?: Lenis }).__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
  return null;
}
