import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "light" | "outlineLight";
type Size = "md" | "lg";

/*
 * Architectural buttons: a squared label block with an optional circular arrow
 * "tab" beside it that slides on hover. Squared corners match the hairline grid.
 */
const base = "group/btn inline-flex items-stretch whitespace-nowrap font-medium uppercase tracking-[0.08em] disabled:cursor-not-allowed disabled:opacity-60";

const block: Record<Variant, string> = {
  primary: "bg-ink text-ivory group-hover/btn:bg-green-800",
  secondary: "text-ink shadow-[inset_0_0_0_1px_var(--color-ink)] group-hover/btn:bg-ink group-hover/btn:text-ivory",
  light: "bg-ivory text-ink group-hover/btn:bg-white",
  outlineLight: "text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.5)] group-hover/btn:bg-white group-hover/btn:text-ink",
};

const tab: Record<Variant, string> = {
  primary: "bg-gold-500 text-ink",
  secondary: "shadow-[inset_0_0_0_1px_var(--color-ink)] text-ink",
  light: "bg-gold-500 text-ink",
  outlineLight: "shadow-[inset_0_0_0_1px_rgb(255_255_255/0.5)] text-white",
};

const sizes: Record<Size, { block: string; tab: string }> = {
  md: { block: "h-12 px-5 text-[0.8125rem]", tab: "size-12" },
  lg: { block: "h-14 px-7 text-sm", tab: "size-14" },
};

type StyleProps = { variant?: Variant; size?: Size; children: ReactNode; className?: string; arrow?: boolean };

function Inner({ variant = "primary", size = "md", children, arrow = true }: StyleProps) {
  return (
    <>
      <span className={cn("flex flex-1 items-center justify-center rounded-sm transition-colors duration-300", block[variant], sizes[size].block)}>{children}</span>
      {arrow && (
        <span aria-hidden className={cn("ml-1 grid shrink-0 place-items-center overflow-hidden rounded-full transition-transform duration-300 group-hover/btn:translate-x-1", tab[variant], sizes[size].tab)}>
          <svg viewBox="0 0 24 24" className="size-4 transition-transform duration-300 group-hover/btn:-rotate-45" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      )}
    </>
  );
}

/** A link styled as a button. External, tel: and mailto: links render as plain anchors. */
export function ButtonLink({ href, variant, size, children, className, arrow, ...rest }: StyleProps & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  const inner = (
    <Inner variant={variant} size={size} arrow={arrow}>
      {children}
    </Inner>
  );
  if (typeof href === "string" && /^(https?:|tel:|mailto:)/.test(href)) {
    const web = href.startsWith("http");
    return (
      <a href={href} className={cn(base, className)} {...(web ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cn(base, className)} {...rest}>
      {inner}
    </Link>
  );
}

export function Button({ variant, size, children, className, arrow, ...rest }: StyleProps & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <button className={cn(base, className)} {...rest}>
      <Inner variant={variant} size={size} arrow={arrow}>
        {children}
      </Inner>
    </button>
  );
}

/** Kept for places that need button styling on a non-button element. */
export function buttonClasses({ className }: { variant?: Variant; size?: Size; className?: string }) {
  return cn(base, className);
}
