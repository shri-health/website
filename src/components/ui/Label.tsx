import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Eyebrow above a section heading: small green uppercase text. */
export function Label({ children, onDark, className }: { children: ReactNode; index?: string; tone?: string; onDark?: boolean; className?: string }) {
  return <span className={cn("type-label block", onDark ? "text-white/75" : "text-green-700", className)}>{children}</span>;
}
