"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { about, services, team, why, type ServiceCard } from "@/content/home";
import { ButtonLink } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";
import { asset } from "@/lib/asset";
import { cn } from "@/lib/cn";
import { gsap, prefersReducedMotion, useGSAP } from "@/components/motion/gsap";

/* ------------------------------------------------------------------ Riding blocks */

/**
 * A block that rides up over the one before it: rounded top corners, a small
 * overlap, and its content lifting into place as it arrives.
 */
export function RideBlock({ children, className, id, labelledBy }: { children: ReactNode; className?: string; id?: string; labelledBy?: string }) {
  const ref = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(ref.current, { y: 80 }, { y: 0, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "top 40%", scrub: true } });
    },
    { scope: ref },
  );
  return (
    <section ref={ref} id={id} aria-labelledby={labelledBy} className={cn("relative -mt-10 rounded-t-lg shadow-[0_-24px_48px_-32px_rgb(18_24_22/0.25)]", className)}>
      {children}
    </section>
  );
}

/* ------------------------------------------------------------------ Why */

/** Centred statement; the paragraph comes into focus word by word as you scroll. */
export function Why() {
  const ref = useRef<HTMLParagraphElement>(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        ref.current!.querySelectorAll("[data-w]"),
        { filter: "blur(8px)", opacity: 0.15 },
        { filter: "blur(0px)", opacity: 1, stagger: 0.06, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 85%", end: "bottom 55%", scrub: true } },
      );
    },
    { scope: ref },
  );
  return (
    <RideBlock className="z-10 bg-ivory" labelledBy="why-heading">
      <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 sm:py-32 lg:py-44">
        <Label>{why.eyebrow}</Label>
        <h2 id="why-heading" className="type-h2 mt-6">
          {why.title}
        </h2>
        <p ref={ref} className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-ink-soft">
          {why.body.split(" ").map((w, i) => (
            <span key={i} data-w className="inline-block">
              {w}&nbsp;
            </span>
          ))}
        </p>
        {why.photos.length > 0 && (
          <ul className="mx-auto mt-14 grid max-w-5xl gap-3 sm:grid-cols-3">
            {why.photos.map((p) => (
              <li key={p.src} className="overflow-hidden rounded-md bg-ivory-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset(p.src)} alt={p.alt} loading="lazy" className={cn("aspect-[3/2] h-full w-full object-cover", p.top && "object-top")} />
              </li>
            ))}
          </ul>
        )}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <ButtonLink href="#team" size="lg">
            Our care team
          </ButtonLink>
          <ButtonLink href="/how-it-works" size="lg" variant="soft">
            How it works
          </ButtonLink>
        </div>
      </div>
    </RideBlock>
  );
}

/* ------------------------------------------------------------------ Services rail */

function ArrowCircle({ light }: { light?: boolean }) {
  return (
    <span aria-hidden className={cn("grid size-16 place-items-center rounded-full ring-1 transition-transform duration-300 group-hover:rotate-45", light ? "ring-white/60 text-white" : "ring-ink/40 text-ink")}>
      <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 17 17 7M8 7h9v9" />
      </svg>
    </span>
  );
}

function Card({ c, i }: { c: ServiceCard; i: number }) {
  const light = c.tone !== "butter";
  return (
    <article
      className={cn(
        "group relative flex h-[30rem] w-[82vw] shrink-0 flex-col overflow-hidden rounded-md p-8 sm:w-[26rem] lg:h-[min(32rem,calc(100svh-22rem))] lg:min-h-[20rem] lg:w-[28rem]",
        c.tone === "butter" && "bg-butter text-ink",
        c.tone === "green" && "bg-green-700 text-white",
        c.tone === "ink" && "bg-green-900 text-white",
        c.tone === "image" && "bg-lab text-white",
      )}
    >
      {c.img && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={asset(c.img)} alt={c.alt ?? ""} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" style={{ objectPosition: c.pos ?? "center" }} />
          <span aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/25 to-black/60" />
        </>
      )}
      <div className="relative">
        <p className="text-lg">{String(i + 1).padStart(2, "0")}</p>
        <h3 className="mt-3 text-[2rem] leading-tight tracking-[-0.02em]">{c.title}</h3>
        {c.body && <p className={cn("mt-4 max-w-xs", light ? "text-white/75" : "text-ink-soft")}>{c.body}</p>}
      </div>
      {c.links ? (
        <ul className="relative mt-auto divide-y divide-ink/15">
          {c.links.map((l) => (
            <li key={l} className="flex items-center justify-between py-4 text-lg">
              {l}
              <svg aria-hidden viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </li>
          ))}
        </ul>
      ) : (
        <>
          <div aria-hidden className="relative mt-auto flex items-end justify-between">
            <p className="text-lg">Enquire now</p>
            <ArrowCircle light={light} />
          </div>
          {/* The whole card opens the enquiry form, introduced for this service. */}
          <Link href={c.topic ? `/contact?about=${c.topic}#enquiry` : "/contact#enquiry"} aria-label={`Enquire about ${c.title.toLowerCase()}`} className="absolute inset-0 z-10 rounded-md focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-current" />
        </>
      )}
    </article>
  );
}

/** Services: on large screens the section pins and the cards scrub sideways under your scroll. */
export function ServicesRail() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const t = track.current!;
        const dist = () => t.scrollWidth - t.clientWidth;
        gsap.to(t, { x: () => -dist(), ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true } });
      });
      return () => mm.revert();
    },
    { scope: root },
  );
  return (
    <section ref={root} id="services" aria-labelledby="services-heading" className="relative z-30 -mt-10 overflow-hidden rounded-t-lg bg-ivory shadow-[0_-24px_48px_-32px_rgb(18_24_22/0.25)]">
      <div className="mx-auto flex min-h-svh max-w-[90rem] flex-col justify-center px-4 py-24 sm:px-6 lg:h-svh lg:px-10 lg:pb-10 lg:pt-28">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <h2 id="services-heading" className="max-w-2xl text-[clamp(2rem,1.2rem+2.4vw,3.4rem)] leading-[1.05] tracking-[-0.03em]">
            {services.title}
          </h2>
          <div className="lg:pt-2">
            <Label>{services.eyebrow}</Label>
            <p className="mt-8 max-w-sm text-[1.0625rem] text-ink-soft">{services.body}</p>
          </div>
        </div>
        <div ref={track} className="-mx-4 mt-14 flex lg:mt-[clamp(1.5rem,4vh,3.5rem)] lg:min-h-0 gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:mx-0 lg:overflow-visible lg:px-0">
          {services.cards.map((c, i) => (
            <Card key={c.title} c={c} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ About */

/** Numbers on the left; on the right a statement whose words darken as you read down. */
export function About() {
  const ref = useRef<HTMLParagraphElement>(null);
  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.fromTo(ref.current!.querySelectorAll("[data-w]"), { color: "#b5c0bb" }, { color: (_, el: HTMLElement) => (el.dataset.strong ? "#121816" : "#8a9691"), stagger: 0.03, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 80%", end: "bottom 50%", scrub: true } });
    },
    { scope: ref },
  );
  return (
    <RideBlock className="z-40 bg-ivory" labelledBy="about-heading">
      <div className="mx-auto grid max-w-[90rem] gap-16 px-4 py-28 sm:px-6 lg:grid-cols-[1fr_1.5fr] lg:px-10 lg:py-36">
        <div>
          <Label>{about.eyebrow}</Label>
          <h2 id="about-heading" className="sr-only">
            About Shri Health
          </h2>
          <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-14">
            {about.stats.map((s) => (
              <div key={s.label} className="border-l border-ink/20 pl-6">
                <dt className="sr-only">{s.label}</dt>
                <dd>
                  <span className="block text-[3.5rem] leading-none tracking-[-0.03em]">
                    {s.value}
                    <span className="text-[2.2rem]">{s.unit}</span>
                  </span>
                  <span className="mt-4 block text-[1.0625rem] text-ink-soft">{s.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <p ref={ref} className="text-[clamp(1.7rem,1.2rem+1.6vw,2.6rem)] leading-[1.28] tracking-[-0.02em]">
            {about.statement.flatMap((part, k) =>
              part.text.split(" ").map((w, i) => (
                <span key={`${k}-${i}`} data-w data-strong={part.strong ? "1" : undefined} className={part.strong ? "text-ink" : "text-[#8a9691]"}>
                  {w}{" "}
                </span>
              )),
            )}
          </p>
          <div className="mt-14 flex flex-wrap gap-3">
            <ButtonLink href="/contact#enquiry" size="lg">
              Book a consultation
            </ButtonLink>
            <ButtonLink href="/plans" size="lg" variant="soft">
              See plans and prices
            </ButtonLink>
          </div>
        </div>
      </div>
    </RideBlock>
  );
}

/* ------------------------------------------------------------------ Team rail */

/** Care team: an intro card, then one card per role; drag or scroll sideways, with a progress line beneath. */
export function TeamRail() {
  const rail = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  useGSAP(() => {
    const el = rail.current!;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? 0.25 + (el.scrollLeft / max) * 0.75 : 1})`;
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    // Sideways trackpad swipes (and shift + wheel) scroll the rail. Lenis would
    // otherwise take any wheel event with a trace of vertical movement.
    const wheel = (e: WheelEvent) => {
      const sideways = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      if (!sideways && !e.shiftKey) return;
      e.stopPropagation();
      if (!sideways) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };
    el.addEventListener("wheel", wheel, { passive: false });
    // Drag to scroll with a mouse. preventDefault stops the browser dragging the photo itself.
    let down = false;
    let sx = 0;
    let sl = 0;
    const pd = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      e.preventDefault();
      down = true;
      sx = e.clientX;
      sl = el.scrollLeft;
      el.style.cursor = "grabbing";
    };
    const pm = (e: PointerEvent) => down && (el.scrollLeft = sl - (e.clientX - sx));
    const pu = () => ((down = false), (el.style.cursor = ""));
    el.addEventListener("pointerdown", pd);
    window.addEventListener("pointermove", pm);
    window.addEventListener("pointerup", pu);
    return () => {
      el.removeEventListener("scroll", update);
      el.removeEventListener("wheel", wheel);
      el.removeEventListener("pointerdown", pd);
      window.removeEventListener("pointermove", pm);
      window.removeEventListener("pointerup", pu);
    };
  });

  return (
    <RideBlock id="team" className="z-50 bg-ivory pb-24" labelledBy="team-heading">
      <div className="mx-auto max-w-[90rem] px-4 pt-6 sm:px-6 lg:px-10">
        <div ref={rail} className="-mx-4 flex cursor-grab select-none gap-3 overflow-x-auto px-4 [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-10">
          <div className="flex h-[32rem] w-[82vw] shrink-0 flex-col rounded-md bg-green-700 p-8 text-white sm:w-[28rem]">
            <Label onDark>{team.eyebrow}</Label>
            <h2 id="team-heading" className="mt-6 text-[2rem] leading-tight tracking-[-0.02em]">
              {team.title}
            </h2>
            <p className="mt-auto max-w-xs text-white/75">Small, steady teams: the same faces each visit, and one Health Manager who knows you.</p>
          </div>
          {team.cards.map((m, i) => (
            <article key={m.role} className="relative flex h-[32rem] w-[70vw] shrink-0 flex-col overflow-hidden rounded-md bg-[linear-gradient(160deg,#dfe8e3,#c9d7d0)] sm:w-[21rem]">
              {m.img ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={asset(m.img)} alt="" loading="lazy" draggable={false} className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: m.pos ?? "center" }} />
              ) : (
                <span aria-hidden className="absolute inset-x-0 top-10 text-center text-[9rem] leading-none tracking-[-0.06em] text-green-700/12">
                  {String(i + 1).padStart(2, "0")}
                </span>
              )}
              <div className="relative mx-8 mb-8 mt-auto rounded-sm bg-surface/85 px-5 py-4 text-center backdrop-blur">
                <h3 className="text-lg font-medium">{m.role}</h3>
                <p className="text-ink-soft">{m.does}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-10 h-px bg-ink/15">
          <span ref={bar} className="block h-px origin-left bg-green-700 transition-transform duration-150" style={{ transform: "scaleX(0.25)" }} />
        </div>
      </div>
    </RideBlock>
  );
}
