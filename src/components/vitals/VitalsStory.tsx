"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { metrics, stages, vitalsIntro } from "@/content/vitals";
import { cn } from "@/lib/cn";
import { Label } from "@/components/ui/Label";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { gsap, prefersReducedMotion, useGSAP } from "@/components/motion/gsap";

const VitalsScene = dynamic(() => import("./VitalsScene"), { ssr: false });

/**
 * The band and the app, told in five scroll stages. The section pins while you
 * scroll; the 3D body, the text on the left and the phone on the right all move
 * through the same stages together.
 */
export function VitalsStory() {
  const root = useRef<HTMLElement>(null);
  const target = useRef(0);
  const progress = useRef(0);
  const [stage, setStage] = useState(0);
  const [load, setLoad] = useState(false);
  const [active, setActive] = useState(false);
  const [reduced] = useState(() => prefersReducedMotion());

  // Load the 3D scene shortly before the section arrives; pause it when off-screen.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      setActive(e.isIntersecting);
      if (e.isIntersecting) setLoad(true);
    }, { rootMargin: "600px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useGSAP(
    () => {
      const st = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${window.innerHeight * 4}`,
          pin: true,
          scrub: true,
          onUpdate: (s) => {
            target.current = s.progress * (stages.length - 1);
            setStage(Math.round(target.current));
          },
        },
      });
      // Ease the scene toward the scroll position every frame.
      const tick = () => {
        progress.current = reduced ? target.current : progress.current + (target.current - progress.current) * 0.08;
      };
      gsap.ticker.add(tick);
      return () => {
        gsap.ticker.remove(tick);
        st.kill();
      };
    },
    { scope: root },
  );

  const s = stages[stage];
  return (
    <section ref={root} aria-labelledby="vitals-heading" className="relative z-20 -mt-10 h-svh overflow-hidden rounded-t-lg bg-green-900 text-white shadow-[0_-24px_48px_-32px_rgb(18_24_22/0.25)]">
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(55%_60%_at_50%_45%,#0f3f3a_0%,#082a28_60%,#061f1d_100%)]" />
      <div className="absolute inset-0">{load && <VitalsScene progress={progress} reducedMotion={reduced} active={active} />}</div>

      <div className="pointer-events-none relative mx-auto grid h-full max-w-[90rem] grid-rows-[auto_minmax(0,1fr)] px-4 pb-24 pt-24 sm:px-6 sm:pb-8 sm:pt-28 lg:grid-cols-[minmax(0,26rem)_1fr_minmax(0,20rem)] lg:grid-rows-1 lg:items-center lg:px-10 lg:pt-20">
        {/* Story text */}
        <div className="pointer-events-auto">
          <Label onDark>{vitalsIntro.eyebrow}</Label>
          <h2 id="vitals-heading" className="mt-5 text-[clamp(1.9rem,1.3rem+1.8vw,2.8rem)] leading-[1.1] tracking-[-0.02em]">
            {vitalsIntro.title}
          </h2>
          <ol aria-hidden className="mt-5 flex gap-1.5 lg:mt-8">
            {stages.map((x, i) => (
              <li key={x.id} className={cn("h-1 flex-1 rounded-full transition-colors duration-500", i <= stage ? (i === 2 || i === 3 ? "bg-amber" : "bg-scan") : "bg-white/15")} />
            ))}
          </ol>
          <div key={s.id} className="mt-4 lg:mt-6 motion-safe:animate-[rise_.5s_cubic-bezier(.22,1,.36,1)_both]" aria-live="polite">
            <p className="text-sm text-white/55">
              {String(stage + 1).padStart(2, "0")} / {String(stages.length).padStart(2, "0")}
            </p>
            <h3 className="mt-2 text-xl leading-snug sm:text-2xl">{s.title}</h3>
            {/* On phones the app screen tells stages 3-5 itself, which leaves room to show it. */}
            <p className={cn("mt-2 max-w-sm text-[0.95rem] text-white/70 sm:mt-3 sm:text-base", stage >= 2 && "max-sm:sr-only")}>{s.body}</p>
            {stage === 1 && (
              <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 sm:mt-6 sm:gap-x-6 sm:gap-y-2.5">
                {metrics.map((m, i) => (
                  <li key={m.label} className="flex items-baseline justify-between gap-2 border-b border-white/10 pb-1.5 text-[0.8rem] sm:gap-3 sm:pb-2 sm:text-sm motion-safe:animate-[rise_.5s_cubic-bezier(.22,1,.36,1)_both]" style={{ animationDelay: `${i * 50}ms` }}>
                    <span className="text-white/70">{m.label}</span>
                    <span className="tabular-nums text-scan">{m.value}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="hidden lg:block" />

        {/* The app */}
        <FitBelowLg className={cn("pointer-events-auto transition-opacity duration-500 lg:opacity-100", stage < 2 ? "max-lg:pointer-events-none max-lg:opacity-0" : "opacity-100")}>
          <Phone stage={stage} />
        </FitBelowLg>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ Phone */

/**
 * Below lg the phone shares a short screen with the story text: scale it down
 * as a whole (resizing it would reflow the app screen) to fit the space left,
 * anchored bottom right.
 */
function FitBelowLg({ children, className }: { children: ReactNode; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = box.current!;
    const fit = () => {
      const h = inner.current!.offsetHeight;
      setScale(window.innerWidth >= 1024 || !h ? 1 : Math.min(1, el.clientHeight / h));
    };
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    fit();
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={box} className={cn("relative min-h-0 pt-4 lg:pt-0", className)}>
      <div ref={inner} className="max-lg:absolute max-lg:bottom-0 max-lg:right-0 max-lg:origin-bottom-right" style={scale < 1 ? { transform: `scale(${scale})` } : undefined}>
        {children}
      </div>
    </div>
  );
}

function Phone({ stage }: { stage: number }) {
  const alert = stage === 2 || stage === 3;
  return (
    <PhoneFrame time="10:02" className="w-[12.5rem] lg:w-[16rem]">
      <div className="relative h-full text-ink">

        {/* Notification banner (stage 4) */}
        <div className={cn("absolute inset-x-2 top-0 z-10 rounded-2xl bg-white/95 p-3 shadow-lg backdrop-blur transition-all duration-500", stage === 3 ? "translate-y-0 opacity-100" : "-translate-y-6 opacity-0")}>
          <p className="text-[0.7rem] text-ink-muted">SHRI HEALTH · now</p>
          <p className="text-[0.8rem] font-medium leading-snug">Resting heart rate is higher than usual. Your Health Manager has been alerted.</p>
        </div>

        <div className="px-4 pt-1">
          <p className="text-[0.7rem] text-ink-muted">Today</p>
          <p className="text-lg leading-tight">Ramesh ji</p>
        </div>

        {stage < 4 ? (
          <div key="vitals" className="mt-3 space-y-2 px-3">
            <div className="flex items-center justify-between rounded-xl bg-green-700 px-3 py-2.5 text-white">
              <span className="text-[0.75rem]">Band connected</span>
              <span className="flex items-center gap-1.5 text-[0.7rem]">
                <span className="size-1.5 animate-pulse rounded-full bg-scan" /> synced
              </span>
            </div>
            {metrics.slice(0, stage === 0 ? 3 : 6).map((m) => {
              const hr = m.label === "Heart rate";
              return (
                <div key={m.label} className={cn("flex items-center justify-between rounded-xl px-3 py-2.5 transition-colors duration-500", hr && alert ? "bg-[#fff1dd] ring-1 ring-amber" : "bg-surface")}>
                  <span className="text-[0.75rem] text-ink-soft">{m.label}</span>
                  <span className={cn("text-[0.85rem] tabular-nums", hr && alert && "font-medium text-[#b35b00]")}>{hr && alert ? "112 bpm ▲" : m.value}</span>
                </div>
              );
            })}
          </div>
        ) : (
          <div key="act" className="mt-3 px-3">
            <div className="rounded-xl bg-green-700 p-3 text-white">
              <p className="text-[0.7rem] text-white/70">Care team on it</p>
              <p className="text-[0.95rem]">Handled on priority</p>
            </div>
            <ol className="mt-3 space-y-2">
              {[
                ["10:02", "Alert received by your Health Manager"],
                ["10:05", "Health Manager called you"],
                ["10:20", "Doctor reviewed your readings"],
                ["4:00 pm", "Nurse visit booked for today"],
              ].map(([t, x], i) => (
                <li key={x} className="flex gap-2.5 rounded-xl bg-surface px-3 py-2.5 motion-safe:animate-[rise_.5s_cubic-bezier(.22,1,.36,1)_both]" style={{ animationDelay: `${i * 120}ms` }}>
                  <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-green-700 text-[0.6rem] text-white">✓</span>
                  <span className="text-[0.75rem] leading-snug">
                    <span className="text-ink-muted">{t}</span> {x}
                  </span>
                </li>
              ))}
            </ol>
            <div className="mt-3 rounded-full bg-butter py-2.5 text-center text-[0.8rem]">Call my Health Manager</div>
          </div>
        )}
      </div>
    </PhoneFrame>
  );
}
