"use client";

import { type RefObject, useEffect } from "react";

/**
 * Scroll-driven story state, kept outside React. Scroll writes `target`;
 * the 3D scene eases `smooth` toward it every frame. React only hears about
 * whole-step changes, so scrolling never causes re-renders.
 */
type Listener = () => void;

export type StoryStore = ReturnType<typeof createStoryStore>;

export function createStoryStore() {
  const state = { target: 0, smooth: 0, step: 0, reducedMotion: false };
  const stepListeners = new Set<Listener>();
  const targetListeners = new Set<Listener>();
  return {
    state,
    setTarget(v: number) {
      if (v === state.target) return;
      state.target = v;
      if (state.reducedMotion) state.smooth = v;
      targetListeners.forEach((l) => l());
      const step = Math.round(v);
      if (step !== state.step) {
        state.step = step;
        stepListeners.forEach((l) => l());
      }
    },
    /** Call once per frame from the scene. */
    tick(dt: number, lambda = 3) {
      state.smooth = state.reducedMotion ? state.target : state.smooth + (state.target - state.smooth) * (1 - Math.exp(-lambda * Math.min(dt, 0.1)));
      return state.smooth;
    },
    subscribeStep(l: Listener) {
      stepListeners.add(l);
      return () => void stepListeners.delete(l);
    },
    subscribeTarget(l: Listener) {
      targetListeners.add(l);
      return () => void targetListeners.delete(l);
    },
    getStep: () => state.step,
  };
}

const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/**
 * Maps scroll to progress. Each `[data-step]` inside the container is a step;
 * progress equals i when step i's centre is on the focus line, and eases with
 * a plateau between steps so the scene holds still while people read.
 * Native scrolling is never hijacked.
 */
export function useScrollSteps(containerRef: RefObject<HTMLElement | null>, store: StoryStore, focus = 0.55) {
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    let anchors: number[] = [];
    let frame = 0;

    const measure = () => {
      const f = window.innerHeight * focus;
      anchors = Array.from(el.querySelectorAll<HTMLElement>("[data-step]"), (s) => {
        const r = s.getBoundingClientRect();
        return r.top + window.scrollY + r.height / 2 - f;
      });
    };
    const update = () => {
      frame = 0;
      if (anchors.length < 2) return;
      const y = window.scrollY;
      const last = anchors.length - 1;
      let p: number;
      if (y <= anchors[0]) p = 0;
      else if (y >= anchors[last]) p = last;
      else {
        let i = 0;
        while (y >= anchors[i + 1]) i++;
        p = i + smoothstep(0.15, 0.85, (y - anchors[i]) / (anchors[i + 1] - anchors[i]));
      }
      store.setTarget(p);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
      onScroll();
    };
    measure();
    update();
    const ro = new ResizeObserver(onResize);
    ro.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [containerRef, store, focus]);
}

/** 0 → 1 as p moves from a to b, smoothed. The timeline primitive used by every scene. */
export function seg(p: number, a: number, b: number) {
  const t = Math.min(1, Math.max(0, (p - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function damp(current: number, target: number, lambda: number, dt: number) {
  return lerp(current, target, 1 - Math.exp(-lambda * Math.min(dt, 0.1)));
}
