"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type MouseEvent } from "react";
import { mainNav, site } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { MenuOverlay } from "./MenuOverlay";
import emblem from "../../../public/brand/emblem.png";
import wordmark from "../../../public/brand/wordmark-name.png";

/**
 * Header: the logo on its own white tile, the navigation in a white box beside
 * it, and the contact pill on the right. It floats over every section.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // Already on the home page, a link to "/" goes nowhere: glide back up to the hero instead.
  const toHomeTop = (e: MouseEvent<HTMLAnchorElement>) => {
    if (pathname !== "/") return;
    e.preventDefault();
    const lenis = (window as Window & { __lenis?: { scrollTo: (y: number) => void } }).__lenis;
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    if (window.location.hash) history.replaceState(null, "", window.location.pathname);
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[100]">
        <a href="#main" className="pointer-events-auto sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-green-700 focus:px-5 focus:py-3 focus:text-white">
          Skip to main content
        </a>
        <div className="mx-auto flex max-w-[90rem] items-start justify-between gap-3 px-4 pt-4 sm:px-6 lg:px-10">
          <div className="pointer-events-auto flex min-w-0 items-stretch gap-2">
            <Link href="/" onClick={toHomeTop} aria-label={`${site.name}, home`} className="flex min-w-0 shrink-0 items-center gap-2.5 rounded-sm bg-surface py-2 pl-2 pr-4 shadow-[0_1px_2px_rgb(18_24_22/0.04)] sm:gap-3 sm:pr-5">
              <span className="grid size-10 shrink-0 place-items-center rounded-[0.6rem] bg-green-700">
                <Image src={emblem} alt="" priority className="size-7 brightness-0 invert" sizes="28px" />
              </span>
              <Image src={wordmark} alt="" priority className="h-[0.95rem] w-auto shrink-0 sm:h-[1.05rem]" sizes="150px" />
            </Link>
            <nav aria-label="Main" className="hidden items-center rounded-sm bg-surface px-3 shadow-[0_1px_2px_rgb(18_24_22/0.04)] lg:flex">
              <ul className="flex items-center">
                {[{ label: "Home", href: "/" }, ...mainNav.filter((n) => n.href !== "/contact")].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} onClick={item.href === "/" ? toHomeTop : undefined} aria-current={pathname === item.href ? "page" : undefined} className={cn("block rounded-full px-4 py-2 text-[1.0625rem] transition-colors hover:text-green-700", pathname === item.href ? "text-green-700" : "text-ink")}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="pointer-events-auto flex shrink-0 items-center gap-2">
            <span className="hidden sm:block">
              <ButtonLink href="/contact#enquiry" arrow size="md">
                Contact us
              </ButtonLink>
            </span>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-12 place-items-center rounded-full bg-surface text-ink lg:hidden"
            >
              <span aria-hidden className="relative block h-2.5 w-4">
                <span className={cn("absolute left-0 block h-[1.5px] w-4 bg-current transition-transform duration-300", open ? "top-1 rotate-45" : "top-0")} />
                <span className={cn("absolute left-0 block h-[1.5px] w-4 bg-current transition-transform duration-300", open ? "top-1 -rotate-45" : "top-2.5")} />
              </span>
            </button>
          </div>
        </div>
      </header>
      <MenuOverlay open={open} onClose={() => setOpen(false)} />
    </>
  );
}
