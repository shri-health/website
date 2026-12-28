"use client";

import { useRef, useState } from "react";
import { planGroups } from "@/content/plans";
import { cn } from "@/lib/cn";
import { Label } from "@/components/ui/Label";
import { gsap, prefersReducedMotion, useGSAP } from "@/components/motion/gsap";
import { RevealText } from "@/components/motion/RevealText";
import { PlanCard } from "./PlanCard";

/**
 * Plans with a sliding switch between billing styles. Switching re-deals the
 * cards and counts each price up to its value. Both groups stay in the HTML
 * (one hidden) so search engines see every plan and price.
 */
export function PlansSection({ detailed, title, intro, headingId = "plans-heading" }: { detailed?: boolean; title: string; intro: string; headingId?: string }) {
  const [index, setIndex] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const dealt = useRef(false);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const panel = root.current?.querySelector(`[data-panel="${index}"]`);
      if (!panel) return;
      // The first deal waits until the cards scroll into view; tab switches deal at once.
      const trigger = dealt.current ? undefined : { trigger: panel, start: "top 80%", once: true };
      dealt.current = true;
      gsap.fromTo(panel.querySelectorAll("[data-card]"), { y: 60, autoAlpha: 0, rotate: 1.5 }, { y: 0, autoAlpha: 1, rotate: 0, duration: 0.9, ease: "expo.out", stagger: 0.1, scrollTrigger: trigger });
      panel.querySelectorAll<HTMLElement>("[data-price]").forEach((el) => {
        const to = Number(el.dataset.price);
        const o = { v: to * 0.6 };
        gsap.to(o, { v: to, duration: 0.9, ease: "power3.out", scrollTrigger: trigger, onUpdate: () => (el.textContent = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(Math.round(o.v / 100) * 100)) });
      });
    },
    { scope: root, dependencies: [index] },
  );

  return (
    <div ref={root}>
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <Label>Plans</Label>
          <RevealText id={headingId} text={title} className="type-h2 mt-5" />
          <p className="measure mt-5 text-lg text-ink-soft">{intro}</p>
        </div>
        <div role="tablist" aria-label="How you would like to pay" className="relative inline-grid grid-cols-2 self-start rounded-full bg-ivory-2 p-1 lg:self-auto">
          <span aria-hidden className="absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-ink transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)]" style={{ transform: `translateX(${index * 100}%)` }} />
          {planGroups.map((g, i) => (
            <button
              key={g.id}
              role="tab"
              type="button"
              id={`tab-${g.id}`}
              aria-selected={index === i}
              aria-controls={`panel-${g.id}`}
              onClick={() => setIndex(i)}
              className={cn("relative h-12 rounded-full px-6 font-medium transition-colors duration-300", index === i ? "text-white" : "text-ink-soft hover:text-ink")}
            >
              {g.tab}
            </button>
          ))}
        </div>
      </div>

      {planGroups.map((g, i) => (
        <div key={g.id} id={`panel-${g.id}`} data-panel={i} role="tabpanel" aria-labelledby={`tab-${g.id}`} hidden={index !== i} className="mt-12">
          <div className="grid gap-4 lg:grid-cols-3">
            {g.plans.map((p) => (
              <div key={p.id} data-card className="h-full">
                <PlanCard plan={p} detailed={detailed} />
              </div>
            ))}
          </div>
          {/* What the cards share, said once beneath them: an open checklist, not another card. */}
          {detailed && (
            <div className="mt-12 border-t border-line pt-8 lg:mt-16 lg:grid lg:grid-cols-[minmax(0,16rem)_1fr] lg:gap-16 lg:pt-10">
              <h3 className="text-xl leading-snug tracking-[-0.01em]">
                Included in every {g.tab.toLowerCase()} plan
              </h3>
              <ul className="mt-6 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:mt-0 lg:grid-cols-3">
                {g.shared.map((s) => (
                  <li key={s} className="flex gap-3">
                    <span aria-hidden className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-green-700/10 text-green-700">
                      <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m3.5 8.5 3 3 6-7" />
                      </svg>
                    </span>
                    <span className="text-ink-soft">{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
