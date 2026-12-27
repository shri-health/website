import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Section label: a short hairline and tiny uppercase text. Structural, not decorative:
 * every section opens with one so the page reads as a numbered system.
 */
export function Label({ children, index, onDark, className }: { children: ReactNode; index?: string; tone?: string; onDark?: boolean; className?: string }) {
  return (
    <span className={cn("type-label flex items-center gap-3", onDark ? "text-white/60" : "text-ink-muted", className)}>
      {index && <span className={cn("font-mono tabular-nums", onDark ? "text-gold-300" : "text-gold-700")}>{index}</span>}
      <span aria-hidden className={cn("h-px w-10", onDark ? "bg-white/30" : "bg-ink/25")} />
      {children}
    </span>
  );
}
