import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "white" | "ivory" | "dark";

const tones: Record<Tone, string> = {
  white: "bg-surface text-ink",
  ivory: "bg-ivory text-ink",
  dark: "bg-green-900 text-white",
};

/** A page section with a hairline beneath. White and ivory alternate down a page. */
export function Section({ id, tone = "white", className, children, labelledBy }: { id?: string; tone?: Tone; className?: string; children: ReactNode; labelledBy?: string }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn(tones[tone], "scroll-mt-16 border-b border-line/70 py-20 lg:py-24", className)}>
      <div className="container-page">{children}</div>
    </section>
  );
}

/** Small gold label, the heading, and one short introduction. */
export function SectionHeading({ id, eyebrow, title, intro, onDark, className }: { id?: string; eyebrow?: string; title: string; intro?: ReactNode; onDark?: boolean; className?: string }) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow && <p className={cn("eyebrow", onDark && "text-green-300")}>{eyebrow}</p>}
      <h2 id={id} className="type-h2 mt-3">
        {title}
      </h2>
      {intro && <p className={cn("mt-4 leading-relaxed", onDark ? "text-white/70" : "text-ink-soft")}>{intro}</p>}
    </div>
  );
}
