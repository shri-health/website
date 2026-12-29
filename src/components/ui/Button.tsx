import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "light" | "white";
type Size = "md" | "lg";

/* Small pill buttons, sized as on the reference site. */
const base =
  "inline-flex items-center justify-center whitespace-nowrap rounded-full font-medium transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-green-700 text-white hover:bg-green-900",
  outline: "border border-ink/15 text-ink hover:border-green-700/40 hover:text-green-700",
  light: "border border-white/40 text-white hover:bg-white/10",
  white: "bg-white text-green-800 hover:bg-green-50",
};

const sizes: Record<Size, string> = {
  md: "px-4 py-2 text-sm",
  lg: "px-6 py-3.5 text-sm",
};

type StyleProps = { variant?: Variant; size?: Size; children: ReactNode; className?: string };

const classes = ({ variant = "primary", size = "md", className }: Omit<StyleProps, "children">) => cn(base, variants[variant], sizes[size], className);

/** A link styled as a button. tel:, mailto: and web links render as plain anchors. */
export function ButtonLink({ href, variant, size, children, className, onClick, ...rest }: StyleProps & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  const cls = classes({ variant, size, className });
  if (typeof href === "string" && /^(https?:|tel:|mailto:|#)/.test(href)) {
    const web = href.startsWith("http");
    return (
      <a href={href} className={cls} onClick={onClick} {...(web ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} onClick={onClick} {...rest}>
      {children}
    </Link>
  );
}

export function Button({ variant, size, children, className, ...rest }: StyleProps & Omit<ComponentProps<"button">, "className" | "children">) {
  return (
    <button className={classes({ variant, size, className })} {...rest}>
      {children}
    </button>
  );
}
