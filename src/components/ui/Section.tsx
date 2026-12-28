import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "ivory" | "surface" | "lab" | "green";

const tones: Record<Tone, string> = {
  ivory: "bg-ivory text-ink",
  surface: "bg-surface text-ink",
  lab: "bg-lab text-white",
  green: "bg-green-800 text-white",
};

/** Page section. Owns vertical rhythm so sections never set their own outer padding. */
export function Section({ id, tone = "ivory", className, children, labelledBy }: { id?: string; tone?: Tone; className?: string; children: ReactNode; labelledBy?: string }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn(tones[tone], "py-16 sm:py-24 lg:py-32", className)}>
      <div className="container-page">{children}</div>
    </section>
  );
}

/** Serif section title with an optional intro, on a reading column. */
export function SectionHeading({ id, title, intro, className, onDark, center }: { id?: string; title: ReactNode; intro?: ReactNode; className?: string; onDark?: boolean; center?: boolean }) {
  return (
    <div className={cn("max-w-3xl", center && "mx-auto text-center", className)}>
      <h2 id={id} className="type-h2">
        {title}
      </h2>
      {intro && <p className={cn("mt-5 text-lg", center ? "mx-auto max-w-2xl" : "measure", onDark ? "text-white/70" : "text-ink-soft")}>{intro}</p>}
    </div>
  );
}
