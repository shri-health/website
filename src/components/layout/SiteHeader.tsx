"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useState } from "react";
import { mainNav, site } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { MenuOverlay } from "./MenuOverlay";
import emblem from "../../../public/brand/emblem.png";

/**
 * Sticky bar in the reference site's style: the name with its line beneath,
 * the four pages, and "Request a callback", which jumps to the form at the
 * foot of every page. On smaller screens the round menu button opens the
 * full-screen menu.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const close = useCallback(() => setOpen(false), []);

  // The menu is a sibling of the header: the header's backdrop blur would trap a fixed child inside its own box.
  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line/70 bg-surface/90 backdrop-blur-md">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-green-700 focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to main content
        </a>
        <div className="container-page flex h-16 items-center justify-between gap-6">
          <Link
            href="/"
            aria-label={`${site.legalName}, home`}
            className="flex shrink-0 items-center gap-2.5"
          >
            <span className="grid size-8 place-items-center rounded-md bg-green-700">
              <Image
                src={emblem}
                alt=""
                priority
                className="size-5 brightness-0 invert"
                sizes="20px"
              />
            </span>
            <span>
              <span className="block font-display text-lg leading-none tracking-tight text-ink">
                {site.legalName}
              </span>
              <span className="mt-1 hidden text-[10px] uppercase tracking-[0.18em] text-green-700 sm:block">
                Your Health, Our Priority
              </span>
            </span>
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-6">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={cn(
                      "text-[15px] transition-colors hover:text-green-700",
                      pathname === item.href
                        ? "text-green-700"
                        : "text-ink-soft",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden sm:block">
              <ButtonLink href="#enquiry">Request a callback</ButtonLink>
            </span>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid size-11 place-items-center rounded-full border border-line bg-surface text-ink lg:hidden"
            >
              <span aria-hidden className="relative block h-2.5 w-4">
                <span
                  className={cn(
                    "absolute left-0 block h-[1.5px] w-4 bg-current transition-transform duration-300",
                    open ? "top-1 rotate-45" : "top-0",
                  )}
                />
                <span
                  className={cn(
                    "absolute left-0 block h-[1.5px] w-4 bg-current transition-transform duration-300",
                    open ? "top-1 -rotate-45" : "top-2.5",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>
      <MenuOverlay open={open} onClose={close} />
    </>
  );
}
