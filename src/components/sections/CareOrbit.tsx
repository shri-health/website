"use client";

import { useEffect, useRef, useState } from "react";
import { careTeam, healthManager } from "@/content/care";
import { cn } from "@/lib/cn";
import { Label } from "@/components/ui/Label";
import { RevealText } from "@/components/motion/RevealText";

/**
 * Your care team, orbiting you. A dotted sphere (you) turns slowly; the
 * people who look after you circle it as labels. Drag to spin, pick a name
 * to read what they do. Drawn on a 2D canvas, so it costs almost nothing.
 */

const team = [{ role: healthManager.role.replace("Your ", ""), detail: healthManager.detail }, ...careTeam];
const N = 1100;

export function CareOrbit() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const labels = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const cv = canvas.current;
    const box = wrap.current;
    if (!cv || !box) return;
    const ctx = cv.getContext("2d")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Points spread evenly over a sphere (Fibonacci lattice).
    const pts = Array.from({ length: N }, (_, i) => {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = i * Math.PI * (3 - Math.sqrt(5));
      return [Math.cos(t) * r, y, Math.sin(t) * r];
    });

    let yaw = 0;
    let vel = reduced ? 0 : 0.0025;
    let dragging = false;
    let lastX = 0;
    let raf = 0;
    let visible = true;
    const tilt = 0.32;

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      cv.width = box.clientWidth * dpr;
      cv.height = box.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(box);

    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      if (!dragging) {
        yaw += vel;
        vel += ((reduced ? 0 : 0.0025) - vel) * 0.02;
      }
      const w = box.clientWidth;
      const h = box.clientHeight;
      const R = Math.min(w, h) * 0.3;
      const cx = w / 2;
      const cy = h / 2;
      ctx.clearRect(0, 0, w, h);
      const cy_ = Math.cos(yaw);
      const sy = Math.sin(yaw);
      const ct = Math.cos(tilt);
      const st = Math.sin(tilt);
      for (const [x, y, z] of pts) {
        const x1 = x * cy_ - z * sy;
        const z1 = x * sy + z * cy_;
        const y1 = y * ct - z1 * st;
        const z2 = y * st + z1 * ct;
        const depth = (z2 + 1) / 2;
        ctx.fillStyle = `rgba(15,76,73,${0.2 + depth * 0.75})`;
        const s = 0.9 + depth * 1.6;
        ctx.fillRect(cx + x1 * R - s / 2, cy - y1 * R - s / 2, s, s);
      }
      // Orbiting labels on a tilted ring around the sphere.
      labels.current.forEach((el, i) => {
        if (!el) return;
        const a = yaw * 0.6 + (i / team.length) * Math.PI * 2;
        // Keep labels inside the frame on narrow screens.
        const orbit = Math.min(R * 1.55, w / 2 - 70);
        const ox = Math.cos(a) * orbit;
        const oz = Math.sin(a);
        const oy = oz * R * 0.42;
        const front = oz > -0.15;
        el.style.transform = `translate(-50%, -50%) translate(${cx + ox}px, ${cy + oy}px) scale(${0.82 + (oz + 1) * 0.12})`;
        el.style.opacity = String(front ? 1 : 0.4);
        el.style.zIndex = front ? "2" : "0";
      });
    };
    frame();

    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(box);
    const down = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      const d = (e.clientX - lastX) * 0.006;
      yaw += d;
      vel = d;
      lastX = e.clientX;
    };
    const up = () => (dragging = false);
    cv.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      cv.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  return (
    <section aria-labelledby="team-heading" className="relative overflow-hidden bg-ivory py-24 lg:py-32">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[1fr_1.25fr]">
        <div>
          <Label>Your care team</Label>
          <RevealText id="team-heading" text="The same few people, always around you." className="type-h2 mt-5" />
          <p className="measure mt-5 text-lg text-ink-soft">Drag the circle, or pick a name. You never explain your history twice.</p>
          <div className="mt-10 min-h-[9rem] rounded-md bg-surface p-6 ring-1 ring-line" aria-live="polite">
            <p className="font-display text-2xl">{team[active].role}</p>
            <p className="mt-2 text-ink-soft">{team[active].detail}</p>
          </div>
        </div>

        <div ref={wrap} className="relative aspect-square w-full touch-pan-y select-none">
          <canvas ref={canvas} className="absolute inset-0 h-full w-full cursor-grab active:cursor-grabbing" aria-hidden />
          <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ivory/80 px-4 py-2 font-display text-xl backdrop-blur">You</div>
          {team.map((m, i) => (
            <button
              key={m.role}
              ref={(el) => {
                labels.current[i] = el;
              }}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={active === i}
              className={cn(
                "absolute left-0 top-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium shadow-chip transition-colors",
                active === i ? "bg-green-800 text-white" : "bg-surface text-ink ring-1 ring-line hover:bg-ivory-2",
              )}
            >
              {m.role}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
