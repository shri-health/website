import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "light" | "outlineLight";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap " +
  "transition-[background-color,color,box-shadow,transform] duration-200 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-green-700 text-white hover:bg-green-800",
  secondary: "bg-surface text-ink shadow-[inset_0_0_0_1px_var(--color-line-strong)] hover:shadow-[inset_0_0_0_1px_var(--color-ink-muted)]",
  light: "bg-white text-ink hover:bg-ivory",
  outlineLight: "text-white shadow-[inset_0_0_0_1px_rgb(255_255_255/0.35)] hover:bg-white/10",
};

const sizes: Record<Size, string> = {
  md: "h-12 px-6 text-[0.975rem]",
  lg: "h-14 px-7 text-base",
};

type StyleProps = { variant?: Variant; size?: Size; children: ReactNode; className?: string };

export function buttonClasses({ variant = "primary", size = "md", className }: Omit<StyleProps, "children">) {
  return cn(base, variants[variant], sizes[size], className);
}

/** A link styled as a button. External, tel: and mailto: links render as plain anchors. */
export function ButtonLink({ href, variant, size, children, className, ...rest }: StyleProps & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  const cls = buttonClasses({ variant, size, className });
  if (typeof href === "string" && /^(https?:|tel:|mailto:)/.test(href)) {
    const web = href.startsWith("http");
    return (
      <a href={href} className={cls} {...(web ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}

export function Button({ variant, size, children, className, ...rest }: StyleProps & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <button className={buttonClasses({ variant, size, className })} {...rest}>
      {children}
    </button>
  );
}
