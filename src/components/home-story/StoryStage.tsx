"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { storySteps } from "@/content/story";
import type { StoryStore } from "@/components/three/scrollStory";
import { cn } from "@/lib/cn";

const Scene = dynamic(() => import("./scene/Scene"), { ssr: false });

function canRender3D() {
  try {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (nav.connection?.saveData) return false;
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * The pinned stage. Paints a soft backdrop at once, loads the 3D world when
 * the browser is idle (three.js and the models download only then), and
 * pauses rendering whenever the stage is off-screen.
 */
export function StoryStage({ store }: { store: StoryStore }) {
  const ref = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);
  const [inView, setInView] = useState(true);
  const step = useSyncExternalStore(store.subscribeStep, store.getStep, () => 0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => (store.state.reducedMotion = mq.matches);
    sync();
    mq.addEventListener("change", sync);
    const hasIdle = typeof window.requestIdleCallback === "function";
    let id = 0;
    if (canRender3D()) {
      const start = () => setLoad(true);
      id = hasIdle ? window.requestIdleCallback(start, { timeout: 1000 }) : (setTimeout(start, 150) as unknown as number);
    }
    return () => {
      mq.removeEventListener("change", sync);
      if (hasIdle) window.cancelIdleCallback(id);
      else clearTimeout(id);
    };
  }, [store]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative h-full w-full overflow-hidden rounded-lg bg-[radial-gradient(90%_80%_at_62%_45%,#f8f3e7_0%,#efe8d9_60%,#e6dcc8_100%)]">
      {load && (
        <div className={cn("absolute inset-0 transition-opacity duration-1000", ready ? "opacity-100" : "opacity-0")}>
          <Scene store={store} active={inView} onReady={() => setReady(true)} />
        </div>
      )}
      {!ready && (
        <p className="absolute bottom-6 right-6 hidden text-sm text-ink-muted lg:block" aria-hidden>
          Setting up the story…
        </p>
      )}
      {/* Step dots */}
      <ol aria-hidden className="absolute bottom-6 right-6 flex gap-1.5">
        {storySteps.map((s, i) => (
          <li key={s.id} className={cn("h-1.5 rounded-full transition-all duration-500", i + 1 === step ? "w-7 bg-green-700" : i + 1 < step ? "w-1.5 bg-gold-500" : "w-1.5 bg-ink/15")} />
        ))}
      </ol>
    </div>
  );
}
