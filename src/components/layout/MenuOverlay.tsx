"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { footerNav, mainNav, site } from "@/config/site";
import { cn } from "@/lib/cn";
import { gsap, prefersReducedMotion } from "@/components/motion/gsap";

/**
 * Fullscreen menu. A dark panel drops from the top and the links rise in one
 * by one, very large. Escape or any link closes it.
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
      gsap.fromTo(el, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: reduced ? 0 : 0.8, ease: "expo.inOut" });
      gsap.fromTo(el.querySelectorAll("[data-m]"), { yPercent: 110 }, { yPercent: 0, duration: reduced ? 0 : 0.9, ease: "expo.out", stagger: 0.05, delay: reduced ? 0 : 0.35 });
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
      document.addEventListener("keydown", onKey);
      return () => document.removeEventListener("keydown", onKey);
    }
    document.documentElement.style.overflow = "";
    gsap.to(el, { clipPath: "inset(0 0 100% 0)", duration: reduced ? 0 : 0.6, ease: "expo.inOut", onComplete: () => void gsap.set(el, { display: "none" }) });
  }, [open, onClose]);

  return (
    <div ref={ref} id="site-menu" className="fixed inset-0 z-[95] hidden bg-green-900 text-ivory" aria-hidden={!open}>
      <div className="mx-auto flex h-full max-w-[90rem] flex-col justify-between px-4 pb-10 pt-28 sm:px-6">
        <nav aria-label="Main">
          <ul>
            {[{ label: "Home", href: "/" }, ...mainNav].map((item) => (
              <li key={item.href} className="overflow-hidden border-b border-white/10">
                <Link
                  href={item.href}
                  onClick={onClose}
                  tabIndex={open ? 0 : -1}
                  data-m
                  className={cn("block py-3 font-display text-[clamp(2.4rem,1.2rem+5vw,5.5rem)] font-medium leading-none tracking-[-0.04em] transition-colors hover:text-gold-300", pathname === item.href && "text-gold-300")}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="grid gap-6 text-white/70 sm:grid-cols-3">
          <a href={site.contact.phoneHref} tabIndex={open ? 0 : -1} className="font-display text-2xl text-ivory hover:underline">
            {site.contact.phoneDisplay}
          </a>
          <a href={site.contact.whatsappHref} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1} className="hover:text-ivory">
            WhatsApp us
          </a>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {footerNav.slice(-2).map((n) => (
              <Link key={n.href} href={n.href} onClick={onClose} tabIndex={open ? 0 : -1} className="hover:text-ivory">
                {n.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
