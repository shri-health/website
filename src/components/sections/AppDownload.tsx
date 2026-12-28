"use client";

import { useRef } from "react";
import { AppStoreButtons } from "@/components/ui/AppStoreButtons";
import { Label } from "@/components/ui/Label";
import Image from "next/image";
import { SpotlightCard } from "@/components/motion/Interactive";
import { AppHomeScreen } from "@/components/ui/AppHomeScreen";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import emblem from "../../../public/brand/emblem.png";
import { gsap, prefersReducedMotion, useGSAP } from "@/components/motion/gsap";

const notes = [
  { title: "Your nurse is on the way", meta: "Arriving at 10:00 am", when: "now", pos: "left-[0%] top-[44%]" },
  { title: "Blood report reviewed", meta: "Your doctor says all is in range", when: "9:12 am", pos: "right-[0%] top-[10%]" },
  { title: "Better sleep this week", meta: "7 h 10 m a night on average", when: "Mon", pos: "right-[3%] bottom-[10%]" },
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
      <div className="relative mx-auto grid max-w-[90rem] overflow-hidden rounded-lg bg-ivory-2 lg:grid-cols-[1fr_1fr]">
        <div className="px-7 py-16 sm:px-12 lg:px-16 lg:py-24">
          <Label>The app</Label>
          <h2 id="app-heading" className="type-h2 mt-5">
            Your health, <em className="accent">in your pocket</em>
          </h2>
          <p className="measure mt-6 text-lg text-ink-soft">
            Your band readings, reports and next visit in one place, explained in plain words. Reach your Health Manager in one tap,
            and let your family follow along with your permission.
          </p>
          <AppStoreButtons className="mt-10" />
        </div>
        <div className="relative hidden min-h-[44rem] items-center justify-center lg:flex">
          <SpotlightCard tilt={8} className="rounded-[3rem]">
            <PhoneFrame className="w-[19rem]">
              <AppHomeScreen />
            </PhoneFrame>
          </SpotlightCard>
          <div aria-hidden className="pointer-events-none absolute inset-x-10 inset-y-12">
            {notes.map((n) => (
              <div key={n.title} data-note className={`absolute ${n.pos} flex w-[17rem] items-start gap-3 rounded-[1.1rem] bg-white/80 p-3 shadow-[0_20px_40px_-20px_rgb(6_32_30/0.35)] ring-1 ring-black/5 backdrop-blur-xl`}>
                <span className="grid size-9 shrink-0 place-items-center rounded-[0.6rem] bg-green-700">
                  <Image src={emblem} alt="" className="size-6 brightness-0 invert" sizes="24px" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between text-[0.7rem] text-ink-muted">
                    <span className="font-medium uppercase tracking-wide">Shri Health</span>
                    <span>{n.when}</span>
                  </span>
                  <span className="mt-0.5 block text-[0.85rem] font-semibold leading-snug">{n.title}</span>
                  <span className="block text-[0.8rem] leading-snug text-ink-soft">{n.meta}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
