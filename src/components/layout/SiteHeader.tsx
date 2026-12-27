"use client";

import { useEffect, useState } from "react";
import { site } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/cn";
import { MenuOverlay } from "./MenuOverlay";

/**
 * Header: Menu on the left, logo centred, booking on the right. Transparent
 * over the hero; a solid bar with a hairline once you scroll.
 */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <>
      <header className={cn("fixed inset-x-0 top-0 z-50 transition-colors duration-500", scrolled && !open ? "border-b border-line bg-ivory/90 backdrop-blur-xl" : "border-b border-transparent")}>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-5 focus:py-3 focus:text-white">
          Skip to main content
        </a>
        <div className="mx-auto grid h-16 max-w-[90rem] grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="site-menu"
              className={cn("type-label flex h-10 items-center gap-2.5 rounded-sm px-3.5 transition-colors", open ? "bg-ivory text-ink" : "text-ink shadow-[inset_0_0_0_1px_var(--color-line-strong)] hover:shadow-[inset_0_0_0_1px_var(--color-ink)]")}
            >
              <span aria-hidden className="relative block h-2.5 w-4">
                <span className={cn("absolute left-0 block h-px w-4 bg-current transition-transform duration-300", open ? "top-1 rotate-45" : "top-0")} />
                <span className={cn("absolute left-0 block h-px w-4 bg-current transition-transform duration-300", open ? "top-1 -rotate-45" : "top-2.5")} />
              </span>
              {open ? "Close" : "Menu"}
            </button>
            <a href={site.contact.phoneHref} className="type-label hidden h-10 items-center px-3 tabular-nums text-ink hover:underline lg:flex">
              {site.contact.phoneDisplay}
            </a>
          </div>
          <Logo priority onDark={open} />
          <div className="flex justify-end">
            <span className="hidden sm:block">
              <ButtonLink href="/contact#enquiry" size="md">
                Book a visit
              </ButtonLink>
            </span>
          </div>
        </div>
      </header>
      <MenuOverlay open={open} onClose={() => setOpen(false)} />
    </>
  );
}
