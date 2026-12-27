"use client";

import { useRef } from "react";
import { careRhythm } from "@/content/care";
import { Label } from "@/components/ui/Label";
import { gsap, prefersReducedMotion, useGSAP } from "@/components/motion/gsap";

/**
 * A year of care as rings, like a tree's: one ring per kind of care, one dot
 * per visit. Scrolling sweeps a hand around the year; dots light up as it
 * passes and the counters climb. The whole year reads at a glance at the end.
 */

const SIZE = 560;
const C = SIZE / 2;
const R0 = 92; // innermost ring
const GAP = 26;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function polar(r: number, turn: number) {
  const a = turn * Math.PI * 2 - Math.PI / 2;
  // Rounded so server and browser produce identical attributes (avoids hydration mismatches).
  const round = (n: number) => Math.round(n * 100) / 100;
  return [round(C + r * Math.cos(a)), round(C + r * Math.sin(a))] as const;
}

export function YearDial() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current!;
      const dots = Array.from(el.querySelectorAll<SVGCircleElement>("[data-turn]"));
      const counters = Array.from(el.querySelectorAll<HTMLElement>("[data-count]"));
      const hand = el.querySelector<SVGGElement>("[data-hand]");
      const arc = el.querySelector<SVGCircleElement>("[data-arc]");
      const circ = 2 * Math.PI * (R0 + GAP * (careRhythm.length - 1));

      const draw = (p: number) => {
        dots.forEach((d) => (d.style.opacity = Number(d.dataset.turn) <= p ? "1" : "0.16"));
        counters.forEach((c) => {
          const n = Number(c.dataset.count);
          c.textContent = n ? String(Math.round(n * p)) : p > 0.02 ? "Daily" : "0";
        });
        if (hand) hand.setAttribute("transform", `rotate(${p * 360} ${C} ${C})`);
        if (arc) arc.style.strokeDashoffset = String(circ * (1 - p));
      };

      if (prefersReducedMotion()) {
        draw(1);
        return;
      }
      draw(0);
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const o = { p: 0 };
        gsap.to(o, { p: 1, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "+=160%", pin: true, scrub: 0.5 }, onUpdate: () => draw(o.p) });
      });
      mm.add("(max-width: 1023px)", () => {
        const o = { p: 0 };
        gsap.to(o, { p: 1, ease: "none", scrollTrigger: { trigger: el.querySelector("svg"), start: "top 75%", end: "bottom 30%", scrub: 0.5 }, onUpdate: () => draw(o.p) });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const outer = R0 + GAP * (careRhythm.length - 1);

  return (
    <section ref={root} aria-labelledby="year-heading" className="relative overflow-hidden bg-surface lg:h-svh">
      <div className="container-page grid h-full items-center gap-12 py-24 lg:grid-cols-[1fr_1.1fr] lg:py-0 lg:pt-16">
        <div>
          <Label tone="green">Your year</Label>
          <h2 id="year-heading" className="type-h2 mt-5">
            A year of care, <em className="font-serif italic">visit by visit</em>
          </h2>
          <p className="measure mt-5 text-lg text-ink-soft">Not one check-up and a report you never read. Each ring is a kind of care; each dot is a time someone looks after you.</p>
          <ul className="mt-10 divide-y divide-line border-y border-line">
            {careRhythm.map((r) => (
              <li key={r.id} className="flex items-baseline justify-between gap-6 py-3">
                <span>
                  <span className="font-medium">{r.label}</span>
                  <span className="ml-2 text-sm text-ink-muted">{r.cadence}</span>
                </span>
                <span data-count={r.perYear ?? 0} className="font-serif text-2xl tabular-nums text-green-700">
                  {r.perYear ?? "Daily"}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-[34rem]">
          <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="w-full" role="img" aria-label="Rings showing every visit and review across one year">
            {/* Month ticks and labels */}
            {MONTHS.map((m, i) => {
              const [x1, y1] = polar(outer + 18, i / 12);
              const [x2, y2] = polar(outer + 26, i / 12);
              const [tx, ty] = polar(outer + 44, (i + 0.5) / 12);
              return (
                <g key={m}>
                  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--color-line-strong)" strokeWidth="1.5" />
                  <text x={tx} y={ty} textAnchor="middle" dominantBaseline="middle" className="fill-ink-muted font-mono text-[11px] uppercase">
                    {m}
                  </text>
                </g>
              );
            })}
            {careRhythm.map((r, ring) => {
              const radius = outer - ring * GAP;
              return (
                <g key={r.id}>
                  <circle cx={C} cy={C} r={radius} fill="none" stroke="var(--color-line)" strokeWidth="1" />
                  {r.perYear === null ? (
                    <circle
                      data-arc
                      cx={C}
                      cy={C}
                      r={radius}
                      fill="none"
                      stroke="var(--color-green-600)"
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeDasharray={Math.round(2 * Math.PI * radius * 100) / 100}
                      strokeDashoffset={0}
                      transform={`rotate(-90 ${C} ${C})`}
                    />
                  ) : (
                    Array.from({ length: r.perYear }, (_, i) => {
                      const turn = (i + 0.5) / r.perYear!;
                      const [x, y] = polar(radius, turn);
                      const big = r.perYear! <= 4;
                      return (
                        <circle
                          key={i}
                          data-turn={turn}
                          cx={x}
                          cy={y}
                          r={big ? 8 : r.perYear! >= 36 ? 3 : 5}
                          fill={big ? "var(--color-gold-500)" : "var(--color-green-700)"}
                          stroke={big ? "var(--color-surface)" : "none"}
                          strokeWidth={big ? 3 : 0}
                          className="transition-opacity duration-200"
                        />
                      );
                    })
                  )}
                </g>
              );
            })}
            {/* The sweeping hand */}
            <g data-hand>
              <line x1={C} y1={C} x2={C} y2={C - outer - 14} stroke="var(--color-ink)" strokeWidth="1.5" />
              <circle cx={C} cy={C - outer - 14} r="4" fill="var(--color-ink)" />
            </g>
            <circle cx={C} cy={C} r={R0 - 30} fill="var(--color-green-800)" />
            <text x={C} y={C - 6} textAnchor="middle" className="fill-white font-serif text-[26px]">
              One year
            </text>
            <text x={C} y={C + 20} textAnchor="middle" className="fill-gold-300 font-mono text-[10px] uppercase tracking-[0.14em]">
              with Shri Health
            </text>
          </svg>
        </div>
      </div>
    </section>
  );
}
