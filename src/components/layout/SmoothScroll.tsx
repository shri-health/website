"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/components/motion/gsap";

/**
 * Gentle inertial scrolling for mouse wheels, driven by GSAP's ticker so
 * scroll-scrubbed animations stay perfectly in sync. Touch-only devices keep
 * plain native scrolling (Lenis is not started there at all); reduced-motion
 * visitors get no smoothing either.
 *
 * On every route change the new page opens at the top (or at its #hash).
 * Without this Lenis keeps the old scroll position and drags the new page to it.
 */
export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.matchMedia("(any-pointer: fine)").matches) return;
    const lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 0.9, anchors: { offset: -88 } });
    lenisRef.current = lenis;
    // Exposed so automated visual checks can jump to an exact scroll position.
    (window as Window & { __lenis?: Lenis }).__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const first = useRef(true);
  useEffect(() => {
    // The first render keeps the browser's own position (reloads, back/forward).
    if (first.current) {
      first.current = false;
      return;
    }
    const lenis = lenisRef.current;
    const hash = window.location.hash;
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    if (target) {
      if (lenis) lenis.scrollTo(target, { offset: -88, immediate: true, force: true });
      else target.scrollIntoView();
    } else {
      if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
      window.scrollTo(0, 0);
    }
    // Pinned sections on the new page measure from the new position.
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [pathname]);

  return null;
}
