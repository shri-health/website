"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";

/** How long scrolling must pause before the bar rises again. */
const SETTLE_MS = 450;

/**
 * Calling and booking one tap away on phones. It fades out of the way while
 * the page is scrolling, so it never covers what is moving past, and rises
 * again once scrolling stops. It stays inside the viewport while hidden:
 * mobile browsers can shift the page when a fixed element sits past the edge.
 */
export function MobileActionBar() {
  const [shown, setShown] = useState(true);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onScroll = () => {
      setShown(false);
      clearTimeout(timer);
      timer = setTimeout(() => setShown(true), SETTLE_MS);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-x-3 bottom-3 z-[90] pb-[env(safe-area-inset-bottom)] transition-[translate,opacity,visibility] duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none sm:hidden",
        shown ? "translate-y-0 opacity-100" : "pointer-events-none invisible translate-y-3 opacity-0",
      )}
    >
      <div className="grid grid-cols-2 gap-1.5 rounded-full bg-surface/95 p-1.5 shadow-[0_16px_40px_-16px_rgb(18_24_22/0.35)] backdrop-blur-xl">
        <a href={site.contact.phoneHref} className="flex h-12 items-center justify-center rounded-full bg-butter text-[1.0625rem] text-ink">
          Call us
        </a>
        <Link href="/contact#enquiry" className="flex h-12 items-center justify-center rounded-full bg-green-700 text-[1.0625rem] text-white">
          Book a visit
        </Link>
      </div>
    </div>
  );
}
