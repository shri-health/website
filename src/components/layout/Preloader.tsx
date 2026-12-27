"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "@/components/motion/gsap";
import emblem from "../../../public/brand/emblem.png";

const KEY = "sh-intro-seen";

/** Runs before paint (layout.tsx) so returning visitors in the same session never see the intro. */
export const preloaderBootScript = `try{if(sessionStorage.getItem("${KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.intro="done"}catch(e){}`;

/**
 * First-visit intro: the emblem, a counter to 100, then the panel lifts away.
 * About a second long, once per session, never for reduced motion.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || document.documentElement.dataset.intro === "done") return;
    const n = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        document.documentElement.dataset.intro = "done";
        try {
          sessionStorage.setItem(KEY, "1");
        } catch {}
      },
    });
    tl.to(n, { v: 100, duration: 1.1, ease: "power2.inOut", onUpdate: () => count.current && (count.current.textContent = String(Math.round(n.v)).padStart(3, "0")) })
      .to(el.querySelector("[data-emblem]"), { scale: 0.85, autoAlpha: 0, duration: 0.4, ease: "power2.in" }, ">-0.1")
      .to(el, { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, "<0.1");
    return () => void tl.kill();
  }, []);

  return (
    <div ref={root} aria-hidden className="intro fixed inset-0 z-[100] flex flex-col items-center justify-center bg-green-900 text-ivory">
      <div data-emblem className="flex flex-col items-center">
        <Image src={emblem} alt="" priority className="size-20" sizes="80px" />
        <p className="type-label mt-6 text-white/60">Shri Health</p>
      </div>
      <span ref={count} className="absolute bottom-6 right-6 font-mono text-5xl tabular-nums text-white/80 sm:text-7xl">
        000
      </span>
      <span className="type-label absolute bottom-8 left-6 text-white/45">Health care that comes home</span>
    </div>
  );
}
