"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

const HelixScene = dynamic(() => import("./HelixScene"), { ssr: false });

/**
 * Lazy wrapper for the ink helix: mounts the WebGL scene when the browser is
 * idle and only renders while it is on screen.
 */
export function Helix({ className, offsetX, tilt, count }: { className?: string; offsetX?: number; tilt?: number; count?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(false);
  const [active, setActive] = useState(false);
  const [reduced] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let ok = false;
    try {
      const c = document.createElement("canvas");
      ok = !!(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {}
    if (!ok) return;
    const io = new IntersectionObserver(([e]) => {
      setActive(e.isIntersecting);
      if (e.isIntersecting) setLoad(true);
    }, { rootMargin: "200px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden className={cn("pointer-events-none absolute inset-0", className)}>
      {load && (
        <div className="absolute inset-0 animate-[fadein_1.2s_ease_both]">
          <HelixScene offsetX={offsetX} tilt={tilt} count={count} active={active} reducedMotion={reduced} />
        </div>
      )}
    </div>
  );
}
