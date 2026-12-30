"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { scanStops } from "@/content/hmaas";
import { cn } from "@/lib/cn";

const BodyScanScene = dynamic(() => import("./BodyScanScene"), { ssr: false });

/**
 * The scanning body at the centre of "How it works": `left` (the steps) on one
 * side, the 3D figure being scanned head to toe in the middle, and the report
 * filling in on the other side as each part is read. Drag sideways on the
 * figure to turn it all the way round.
 * The report is real HTML, so it reads without WebGL.
 */
export function BodyScan({ left, className }: { left?: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(false);
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false);
  const [webgl, setWebgl] = useState(true);
  const [progress, setProgress] = useState<{ stop: number; done: boolean }>({ stop: -1, done: false });
  const [reduced] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let ok = false;
    try {
      const c = document.createElement("canvas");
      ok = !!(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {}
    if (!ok) {
      // Without WebGL the report stands on its own, fully filled in.
      queueMicrotask(() => (setWebgl(false), setProgress({ stop: scanStops.length - 1, done: true })));
      return;
    }
    // Load the scene and its models as soon as the page is idle, so the figure is ready before it scrolls into view.
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
    const cancelIdle = window.cancelIdleCallback ?? window.clearTimeout;
    const handle = idle(() => setLoad(true), { timeout: 1500 });
    const io = new IntersectionObserver(
      ([e]) => {
        setActive(e.isIntersecting);
        if (e.isIntersecting) setLoad(true);
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => (cancelIdle(handle), io.disconnect());
  }, []);

  const onProgress = useCallback((stop: number, done: boolean) => setProgress({ stop, done }), []);
  const onReady = useCallback(() => setReady(true), []);

  const read = progress.stop >= 0 ? scanStops[progress.stop] : null;

  return (
    <div ref={ref} className={cn("grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)_minmax(0,1fr)] lg:gap-12", className)}>
      {/* Left of the figure: whatever the section puts there (the steps). */}
      <div className="order-3 lg:order-1">{left}</div>

      {/* The figure. Dragging sideways turns it all the way round (three.js OrbitControls). */}
      <figure className="relative order-1 h-[26rem] lg:order-2 lg:h-full">
        <div aria-hidden className={cn("absolute inset-0 bottom-6 select-none", webgl && "cursor-grab active:cursor-grabbing")}>
          {load && (
            <div className={cn("absolute inset-0 transition-opacity duration-700", ready ? "opacity-100" : "opacity-0")}>
              <BodyScanScene active={active} reducedMotion={reduced} onProgress={onProgress} onReady={onReady} />
            </div>
          )}
        </div>
        {webgl && <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 text-center text-xs text-ink-muted">Drag sideways to turn the body</figcaption>}
      </figure>

      {/* Right of the figure: the report, filling in as the scan passes. */}
      <div className="order-2 lg:order-3">
        <p className="text-sm text-green-700">{progress.done ? "Report ready" : read ? `Checking: ${read.name}` : "Scanning head to toe"}</p>
        <ul className="mt-3 grid grid-cols-2 gap-x-5 border-b border-line lg:block">
          {scanStops.map((s, i) => {
            const shown = progress.done || i <= progress.stop;
            return (
              <li key={s.id} className={cn("border-t border-line py-2 transition-opacity duration-500", shown ? "opacity-100" : "opacity-35")}>
                <p className="text-left text-sm text-ink">{s.name}</p>
                <p className="text-left text-xs text-ink-muted">{s.reading}</p>
              </li>
            );
          })}
        </ul>
        <p className={cn("mt-3 text-xs text-green-700 transition-opacity", progress.done ? "opacity-100" : "opacity-0")}>Sent to your Health Manager and doctor.</p>
      </div>
    </div>
  );
}
