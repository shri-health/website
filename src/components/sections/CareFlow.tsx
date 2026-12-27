"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { Label } from "@/components/ui/Label";
import { RevealText } from "@/components/motion/RevealText";

/**
 * How care connects: an interactive system diagram. Signals flow from you
 * (nurse visits, band, lab) to your Health Manager, who brings in the doctor
 * and keeps family informed. Hover or tap a node to follow its path.
 */

type NodeId = "you" | "nurse" | "band" | "lab" | "manager" | "doctor" | "family";

const nodes: Record<NodeId, { label: string; x: number; y: number; detail: string; main?: boolean }> = {
  nurse: { label: "Nurse visit", x: 14, y: 18, detail: "Every 10 days: vitals, medicines and a sample when needed." },
  band: { label: "Health band", x: 14, y: 50, detail: "Heart rate, sleep and steps, every day, automatically." },
  lab: { label: "Partner lab", x: 14, y: 82, detail: "Tests come back to your care team, not just your inbox." },
  you: { label: "You", x: 38, y: 50, detail: "Everything starts with you, at home.", main: true },
  manager: { label: "Health Manager", x: 64, y: 50, detail: "Sees everything, spots changes, and calls you first.", main: true },
  doctor: { label: "Doctor", x: 88, y: 26, detail: "Reviews every report monthly and adjusts your plan." },
  family: { label: "Family app", x: 88, y: 74, detail: "With your permission, your children stay informed." },
};

const links: [NodeId, NodeId][] = [
  ["nurse", "you"],
  ["band", "you"],
  ["lab", "you"],
  ["you", "manager"],
  ["manager", "doctor"],
  ["manager", "family"],
];

function path(a: NodeId, b: NodeId) {
  const A = nodes[a];
  const B = nodes[b];
  const mx = (A.x + B.x) / 2;
  return `M ${A.x} ${A.y} C ${mx} ${A.y}, ${mx} ${B.y}, ${B.x} ${B.y}`;
}

export function CareFlow() {
  const [focus, setFocus] = useState<NodeId | null>(null);
  const isLit = (a: NodeId, b: NodeId) => !focus || focus === a || focus === b || (focus === "you" && (a === "you" || b === "you")) || (focus === "manager" && (a === "manager" || b === "manager"));

  return (
    <section aria-labelledby="flow-heading" className="relative overflow-hidden bg-ivory py-24 lg:py-32">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 size-[70rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgb(196_154_69/0.14),transparent_60%)]" />
      <div className="container-page relative">
        <div className="mx-auto max-w-2xl text-center">
          <Label className="justify-center">How care connects</Label>
          <RevealText id="flow-heading" text="Every signal reaches a person who knows you." className="type-h2 mt-5" />
          <p className="mt-5 text-lg text-ink-soft">Follow a line. Nothing about your health sits unread in a report or an app.</p>
        </div>

        <div className="relative mx-auto mt-16 aspect-[16/10] w-full max-w-5xl max-md:hidden">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
            {links.map(([a, b]) => (
              <g key={`${a}-${b}`} className="transition-opacity duration-300" style={{ opacity: isLit(a, b) ? 1 : 0.15 }}>
                <path d={path(a, b)} fill="none" stroke="var(--color-line-strong)" strokeWidth="0.25" vectorEffect="non-scaling-stroke" />
                <path d={path(a, b)} fill="none" stroke="var(--color-green-600)" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeDasharray="2 14" strokeLinecap="round" className="motion-safe:animate-[flow_1.6s_linear_infinite]" />
              </g>
            ))}
          </svg>
          {(Object.keys(nodes) as NodeId[]).map((id) => {
            const n = nodes[id];
            return (
              <button
                key={id}
                type="button"
                onMouseEnter={() => setFocus(id)}
                onMouseLeave={() => setFocus(null)}
                onFocus={() => setFocus(id)}
                onBlur={() => setFocus(null)}
                onClick={() => setFocus((f) => (f === id ? null : id))}
                className={cn(
                  "group absolute -translate-x-1/2 -translate-y-1/2 rounded-full text-left transition-[transform,box-shadow,background-color] duration-300 hover:scale-[1.04]",
                  n.main ? "bg-green-800 px-6 py-4 text-white shadow-panel" : "bg-surface px-5 py-3 shadow-chip ring-1 ring-line",
                  focus && focus !== id && "opacity-60",
                )}
                style={{ left: `${n.x}%`, top: `${n.y}%` }}
                aria-describedby={`flow-${id}`}
              >
                <span className="flex items-center gap-2 font-medium">
                  <span className={cn("size-2 rounded-full", n.main ? "bg-gold-300" : "bg-green-600", "motion-safe:animate-pulse")} />
                  {n.label}
                </span>
                <span
                  id={`flow-${id}`}
                  className={cn(
                    "pointer-events-none absolute left-1/2 top-full z-10 mt-3 w-56 -translate-x-1/2 rounded-sm bg-ink px-4 py-3 text-sm leading-snug text-white shadow-panel transition-all duration-300",
                    focus === id ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0",
                  )}
                >
                  {n.detail}
                </span>
              </button>
            );
          })}
        </div>

        {/* Phones: the same flow as a vertical list */}
        <ol className="mx-auto mt-12 max-w-md space-y-3 md:hidden">
          {(["nurse", "band", "lab", "you", "manager", "doctor", "family"] as NodeId[]).map((id) => (
            <li key={id} className={cn("rounded-md p-4", nodes[id].main ? "bg-green-800 text-white" : "bg-surface ring-1 ring-line")}>
              <p className="font-medium">{nodes[id].label}</p>
              <p className={cn("text-sm", nodes[id].main ? "text-white/70" : "text-ink-soft")}>{nodes[id].detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
