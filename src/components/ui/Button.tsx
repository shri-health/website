import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "soft" | "white" | "outlineLight";
type Size = "md" | "lg";

/*
 * Pill buttons. `arrow` adds a butter circle with a ↗ inside the pill on the
 * right (used for the main contact actions); it turns on hover.
 */
const base =
  "group/btn inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-full font-normal transition-[background-color,color,box-shadow] duration-300 disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-green-700 text-white hover:bg-green-800",
  soft: "bg-butter text-ink hover:bg-butter-2",
  white: "bg-surface text-ink shadow-[inset_0_0_0_1px_var(--color-line)] hover:shadow-[inset_0_0_0_1px_var(--color-line-strong)]",
  outlineLight: "text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.4)] hover:bg-white/10",
};

const sizes: Record<Size, { plain: string; arrow: string; circle: string }> = {
  md: { plain: "h-12 px-6 text-[1.0625rem]", arrow: "h-12 pl-6 pr-1.5 text-[1.0625rem]", circle: "size-9" },
  lg: { plain: "h-14 px-8 text-lg", arrow: "h-14 pl-8 pr-1.5 text-lg", circle: "size-11" },
};

type StyleProps = { variant?: Variant; size?: Size; children: ReactNode; className?: string; arrow?: boolean };

function classes({ variant = "primary", size = "md", arrow, className }: Omit<StyleProps, "children">) {
  return cn(base, variants[variant], arrow ? sizes[size].arrow : sizes[size].plain, arrow && "justify-between", className);
}

function Inner({ size = "md", children, arrow }: Pick<StyleProps, "size" | "children" | "arrow">) {
  return (
    <>
      <span>{children}</span>
      {arrow && (
        <span aria-hidden className={cn("grid shrink-0 place-items-center rounded-full bg-butter text-ink", sizes[size].circle)}>
          <svg viewBox="0 0 24 24" className="size-[45%] transition-transform duration-300 group-hover/btn:rotate-45" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17 17 7M8 7h9v9" />
          </svg>
        </span>
      )}
    </>
  );
}

/** A link styled as a button. External, tel: and mailto: links render as plain anchors. */
export function ButtonLink({ href, variant, size, children, className, arrow, ...rest }: StyleProps & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  const cls = classes({ variant, size, arrow, className });
  const inner = (
    <Inner size={size} arrow={arrow}>
      {children}
    </Inner>
  );
  if (typeof href === "string" && /^(https?:|tel:|mailto:)/.test(href)) {
    const web = href.startsWith("http");
    return (
      <a href={href} className={cls} {...(web ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {inner}
    </Link>
  );
}

export function Button({ variant, size, children, className, arrow, ...rest }: StyleProps & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <button className={classes({ variant, size, arrow, className })} {...rest}>
      <Inner size={size} arrow={arrow}>
        {children}
      </Inner>
    </button>
  );
}

export function buttonClasses(p: Omit<StyleProps, "children">) {
  return classes(p);
}
