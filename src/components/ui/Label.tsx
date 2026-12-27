import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Small mono pill that names a section. The dot colour carries meaning (gold = care, green = health, mint = lab). */
export function Label({ children, tone = "gold", onDark, className }: { children: ReactNode; tone?: "gold" | "green" | "mint"; onDark?: boolean; className?: string }) {
  const dot = { gold: "bg-gold-500", green: "bg-green-600", mint: "bg-scan" }[tone];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[0.72rem] uppercase tracking-[0.12em]",
        onDark ? "bg-white/8 text-white/75 ring-1 ring-white/15" : "bg-surface text-ink-soft ring-1 ring-line",
        className,
      )}
    >
      <span aria-hidden className={cn("size-1.5 rounded-full", dot)} />
      {children}
    </span>
  );
}
