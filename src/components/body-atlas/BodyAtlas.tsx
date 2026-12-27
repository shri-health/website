"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { atlasSystems } from "@/content/atlas";
import { cn } from "@/lib/cn";
import { Label } from "@/components/ui/Label";
import { RevealText } from "@/components/motion/RevealText";

const AtlasScene = dynamic(() => import("./AtlasScene"), { ssr: false });

const TOUR_MS = 7000;

/**
 * Body Atlas: pick a body system (menu, organ or Next/Back) and the camera
 * flies to it while the panel explains how Shri Health looks after it.
 * Everything in the panel is real HTML, so it also works without WebGL.
 */
export function BodyAtlas() {
  const section = useRef<HTMLElement>(null);
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [touring, setTouring] = useState(false);
  const [paused, setPaused] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  // Narration belongs to one topic; switching topic ends it.
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const index = atlasSystems.findIndex((s) => s.id === activeId);
  const active = index >= 0 ? atlasSystems[index] : null;
  const speaking = speakingId !== null && speakingId === activeId;

  // Load the 3D scene shortly before the section scrolls into view.
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    let ok = false;
    try {
      const c = document.createElement("canvas");
      ok = !!(c.getContext("webgl2") || c.getContext("webgl"));
    } catch {}
    if (!ok) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setLoad(true), io.disconnect()), { rootMargin: "600px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const go = useCallback((step: number) => {
    setActiveId((cur) => {
      const i = atlasSystems.findIndex((s) => s.id === cur);
      const next = (i + step + atlasSystems.length) % atlasSystems.length;
      return atlasSystems[i < 0 ? (step > 0 ? 0 : atlasSystems.length - 1) : next].id;
    });
  }, []);

  // Guided tour: advance on its own until the visitor takes over or pauses.
  useEffect(() => {
    if (!touring || paused) return;
    const t = setTimeout(() => go(1), TOUR_MS);
    return () => clearTimeout(t);
  }, [touring, paused, activeId, go]);

  // Stop narration when the topic changes or the section unmounts.
  useEffect(() => {
    window.speechSynthesis?.cancel();
  }, [activeId]);
  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  const pick = (id: string) => {
    setTouring(false);
    setActiveId(id);
  };

  const speak = () => {
    if (!active || !("speechSynthesis" in window)) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeakingId(null);
      return;
    }
    const text = `${active.name}. ${active.oneLiner} We check: ${active.checks.map((c) => `${c.what}, ${c.when}`).join(". ")}. ${active.whyItMatters}`;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-IN";
    u.rate = 0.92;
    u.onend = () => setSpeakingId(null);
    window.speechSynthesis.speak(u);
    setSpeakingId(active.id);
  };

  return (
    <section ref={section} id="body-atlas" aria-labelledby="atlas-heading" className="relative z-30 -mt-10 scroll-mt-20 rounded-t-lg bg-ivory px-3 pb-3 pt-3 shadow-[0_-24px_48px_-32px_rgb(18_24_22/0.25)] sm:px-6 lg:px-10 lg:pt-10">
      <div className="mx-auto max-w-[90rem] overflow-hidden rounded-lg bg-lab text-white">
        <div className="flex flex-col gap-8 px-6 pb-8 pt-16 sm:px-10 lg:flex-row lg:items-end lg:justify-between lg:px-14 lg:pt-20">
          <div className="max-w-2xl">
            <Label onDark>
              Body Atlas
            </Label>
            <RevealText id="atlas-heading" text="Take a look inside" className="type-h2 mt-5" />
            <p className="mt-5 text-lg text-white/70">
              Choose a part of the body to see what we check, how often, and why it matters. Drag to turn the body; pinch or scroll to zoom.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => {
                setTouring(true);
                setPaused(false);
                setActiveId(atlasSystems[0].id);
              }}
              className="h-12 rounded-full bg-scan px-6 font-medium text-lab transition-colors hover:bg-white"
            >
              Start guided tour
            </button>
            <button
              type="button"
              onClick={() => {
                setTouring(false);
                setActiveId(null);
                setResetKey((k) => k + 1);
              }}
              className="h-12 rounded-full px-6 font-medium text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.3)] hover:bg-white/10"
            >
              Explore freely
            </button>
          </div>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)] gap-px border-t border-white/10 bg-white/10 lg:grid-cols-[15rem_minmax(0,1fr)_23rem]">
          {/* Systems menu */}
          <nav aria-label="Body systems" className="order-2 bg-lab p-3 lg:order-1 lg:p-4">
            <ul className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-1 lg:overflow-visible">
              {atlasSystems.map((s) => (
                <li key={s.id} className="shrink-0">
                  <button
                    type="button"
                    aria-pressed={activeId === s.id}
                    onClick={() => pick(s.id)}
                    className={cn(
                      "w-full whitespace-nowrap rounded-sm px-4 py-3 text-left text-[0.975rem] transition-colors",
                      activeId === s.id ? "bg-scan font-medium text-lab" : "text-white/75 hover:bg-white/8 hover:text-white",
                    )}
                  >
                    {s.name}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* 3D view */}
          <div className="relative order-1 h-[58svh] min-h-[24rem] bg-[radial-gradient(60%_60%_at_50%_45%,#0d3b36_0%,#06201e_70%)] lg:order-2 lg:h-[44rem]">
            {load && (
              <div className={cn("absolute inset-0 transition-opacity duration-1000", ready ? "opacity-100" : "opacity-0")}>
                <AtlasScene activeId={activeId} onPick={pick} paused={paused} resetKey={resetKey} reducedMotion={reducedMotion} onReady={() => setReady(true)} />
              </div>
            )}
            {!ready && <p className="absolute inset-0 grid place-items-center text-white/50">{load ? "Preparing the 3D body…" : "Scroll here to load the 3D body"}</p>}
            <p className="pointer-events-none absolute left-4 top-4 rounded-full bg-black/25 px-3 py-1.5 text-xs text-white/70">Illustrative model, not a scan</p>
            <div className="absolute bottom-4 left-4 flex gap-2">
              <button type="button" onClick={() => setPaused((p) => !p)} className="h-10 rounded-full bg-black/30 px-4 text-sm text-white backdrop-blur hover:bg-black/50">
                {paused ? "Resume" : "Pause"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTouring(false);
                  setActiveId(null);
                  setResetKey((k) => k + 1);
                }}
                className="h-10 rounded-full bg-black/30 px-4 text-sm text-white backdrop-blur hover:bg-black/50"
              >
                Reset view
              </button>
            </div>
          </div>

          {/* Detail panel */}
          <div className="order-3 flex flex-col bg-lab p-6 sm:p-8" aria-live="polite">
            {active ? (
              <>
                <p className="text-sm text-scan">
                  {index + 1} of {atlasSystems.length}
                  {touring && !paused ? ", guided tour" : ""}
                </p>
                <h3 className="mt-2 font-display text-[2rem] leading-tight">{active.name}</h3>
                <p className="mt-3 text-white/75">{active.oneLiner}</p>
                <dl className="mt-6 divide-y divide-white/10 border-y border-white/10">
                  {active.checks.map((c) => (
                    <div key={c.what} className="py-3">
                      <dt className="text-white">{c.what}</dt>
                      <dd className="text-sm text-white/55">{c.when}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-6 text-white/75">{active.whyItMatters}</p>
                <div className="mt-auto flex flex-wrap items-center gap-2 pt-8">
                  <button type="button" onClick={() => (setTouring(false), go(-1))} className="h-11 rounded-full px-5 text-sm shadow-[inset_0_0_0_1px_rgb(255_255_255/0.3)] hover:bg-white/10">
                    Back
                  </button>
                  <button type="button" onClick={() => (setTouring(false), go(1))} className="h-11 rounded-full bg-white px-5 text-sm font-medium text-lab hover:bg-scan">
                    Next
                  </button>
                  <button type="button" onClick={speak} className="ml-auto h-11 rounded-full px-4 text-sm text-scan hover:bg-white/10">
                    {speaking ? "Stop reading" : "Read aloud"}
                  </button>
                </div>
              </>
            ) : (
              <>
                <h3 className="font-display text-[2rem] leading-tight">Nine parts of you, looked after all year</h3>
                <p className="mt-4 text-white/70">
                  Your nurse, doctor, lab and band each watch over different parts of the body. Tap an organ, pick from the list,
                  or start the guided tour.
                </p>
                <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-white/60">
                  {atlasSystems.map((s) => (
                    <li key={s.id}>{s.name}</li>
                  ))}
                </ul>
                <p className="mt-auto pt-8 text-sm text-white/45">For information only. Your doctor decides which tests you need.</p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
