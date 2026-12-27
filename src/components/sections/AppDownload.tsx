"use client";

import { useRef } from "react";
import { AppStoreButtons } from "@/components/ui/AppStoreButtons";
import { Label } from "@/components/ui/Label";
import { SpotlightCard } from "@/components/motion/Interactive";
import { gsap, prefersReducedMotion, useGSAP } from "@/components/motion/gsap";

const notes = [
  { title: "Nurse Priya is on her way", meta: "Arriving 10:00 am", pos: "left-0 top-[18%]" },
  { title: "Blood report reviewed", meta: "Dr. Mehra, all in range", pos: "right-0 top-[44%]" },
  { title: "Sleep was better this week", meta: "7 h 10 m average", pos: "left-[6%] bottom-[14%]" },
];

/** App call to action. The phone tilts toward the cursor; notifications float in one after another. */
export function AppDownload() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo("[data-note]", { autoAlpha: 0, y: 30, scale: 0.94 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.9, ease: "expo.out", stagger: 0.25, scrollTrigger: { trigger: root.current, start: "top 65%", once: true } });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="app-heading" className="px-3 py-3">
      <div className="relative mx-auto grid max-w-[80rem] overflow-hidden rounded-lg bg-ivory-2 lg:grid-cols-[1fr_1fr]">
        <div className="px-7 py-16 sm:px-12 lg:px-16 lg:py-24">
          <Label>The app</Label>
          <h2 id="app-heading" className="type-h2 mt-5">
            Your health, <em className="font-serif italic">in your pocket</em>
          </h2>
          <p className="measure mt-6 text-lg text-ink-soft">
            Big text, few buttons. See a report the moment your doctor has reviewed it, know who is coming on Thursday, and call your Health Manager with one tap. Free for members and their families.
          </p>
          <AppStoreButtons className="mt-10" />
        </div>
        <div className="relative hidden min-h-[34rem] items-center justify-center lg:flex">
          <SpotlightCard tilt={10} className="w-64 rounded-[2.75rem]">
            <div className="rounded-[2.75rem] bg-ink p-2.5 shadow-panel">
              <PhoneScreen />
            </div>
          </SpotlightCard>
          <div aria-hidden className="pointer-events-none absolute inset-x-10 inset-y-12">
            {notes.map((n) => (
              <div key={n.title} data-note className={`absolute ${n.pos} w-56 rounded-sm bg-surface/95 px-4 py-3 shadow-panel backdrop-blur`}>
                <p className="text-sm font-medium">{n.title}</p>
                <p className="text-xs text-ink-muted">{n.meta}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PhoneScreen() {
  return (
    <div className="overflow-hidden rounded-[2.25rem] bg-ivory px-5 pb-24 pt-11 text-ink">
      <p className="text-ink-muted">Thursday</p>
      <p className="font-serif text-2xl">Good morning, Kamla ji</p>
      <div className="mt-5 rounded-2xl bg-green-700 p-4 text-white">
        <p className="text-sm text-white/70">Nurse visit today</p>
        <p className="text-lg font-medium">10:00 am, Priya</p>
      </div>
      <div className="mt-3 rounded-2xl bg-surface p-4">
        <p className="font-medium">Blood report is ready</p>
        <p className="text-sm text-ink-muted">Reviewed by Dr. Mehra</p>
      </div>
      <div className="mt-3 rounded-2xl bg-surface p-4">
        <p className="text-sm font-medium">Resting heart rate</p>
        <div className="mt-3 flex h-14 items-end gap-1.5">
          {[58, 64, 52, 70, 61, 63, 55].map((h, i) => (
            <span key={i} className={i === 6 ? "flex-1 rounded bg-gold-500" : "flex-1 rounded bg-green-100"} style={{ height: `${h + 25}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}
