"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { footerNav, mainNav, site } from "@/config/site";
import { cn } from "@/lib/cn";
import { gsap, prefersReducedMotion } from "@/components/motion/gsap";

/**
 * Full-screen menu for phones and tablets (the previous design's menu, in the
 * current type and colours). A green panel drops down under the header and the
 * links rise in one by one. Escape or any link closes it.
 */
export function MenuOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = prefersReducedMotion();
    if (open) {
      document.documentElement.style.overflow = "hidden";
      gsap.set(el, { display: "block" });
      gsap.fromTo(el, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: reduced ? 0 : 0.7, ease: "expo.inOut" });
      gsap.fromTo(el.querySelectorAll("[data-m]"), { yPercent: 110 }, { yPercent: 0, duration: reduced ? 0 : 0.8, ease: "expo.out", stagger: 0.05, delay: reduced ? 0 : 0.3 });
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
      document.addEventListener("keydown", onKey);
      return () => document.removeEventListener("keydown", onKey);
    }
    document.documentElement.style.overflow = "";
    gsap.to(el, { clipPath: "inset(0 0 100% 0)", duration: reduced ? 0 : 0.5, ease: "expo.inOut", onComplete: () => void gsap.set(el, { display: "none" }) });
  }, [open, onClose]);

  return (
    <div ref={ref} id="site-menu" className="fixed inset-x-0 bottom-0 top-16 z-40 hidden bg-green-900 text-white lg:hidden" aria-hidden={!open}>
      <div className="container-page flex h-full flex-col justify-between pb-10 pt-8">
        <nav aria-label="Main">
          <ul>
            {mainNav.map((item) => (
              <li key={item.href} className="overflow-hidden border-b border-white/10">
                <Link
                  href={item.href}
                  onClick={onClose}
                  tabIndex={open ? 0 : -1}
                  data-m
                  aria-current={pathname === item.href ? "page" : undefined}
                  className={cn("block py-4 text-[clamp(1.75rem,1.2rem+3vw,2.75rem)] leading-tight tracking-[-0.02em] transition-colors hover:text-green-300", pathname === item.href && "text-green-300")}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="grid gap-5 text-white/70">
          <a href="#enquiry" onClick={onClose} tabIndex={open ? 0 : -1} className="inline-flex w-fit items-center rounded-full bg-white px-6 py-3.5 text-sm font-medium text-green-800">
            Request a callback
          </a>
          <div className="flex flex-wrap gap-x-8 gap-y-2">
            <a href={site.contact.phoneHref} tabIndex={open ? 0 : -1} className="text-xl text-white hover:underline">
              {site.contact.phoneDisplay}
            </a>
            <a href={site.contact.whatsappHref} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1} className="self-center hover:text-white">
              WhatsApp us
            </a>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {footerNav.slice(-2).map((n) => (
              <Link key={n.href} href={n.href} onClick={onClose} tabIndex={open ? 0 : -1} className="hover:text-white">
                {n.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
