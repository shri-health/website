"use client";

import { useEffect, useId, useRef, useState } from "react";
import { site } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { NavLinks } from "./NavLinks";

/** Menu for smaller screens. Closes on Escape or when a link is chosen. */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="flex h-12 items-center gap-3 rounded-full px-4 font-medium text-ink"
      >
        <span aria-hidden className="relative block h-3 w-5">
          <span className={`absolute left-0 block h-[1.5px] w-5 bg-current transition-transform ${open ? "top-1.5 rotate-45" : "top-0"}`} />
          <span className={`absolute left-0 block h-[1.5px] w-5 bg-current transition-transform ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
        </span>
        {open ? "Close" : "Menu"}
      </button>

      <div id={panelId} hidden={!open} className="fixed inset-x-3 top-[4.75rem] z-40 rounded-lg border border-line bg-ivory p-3 shadow-panel">
        <nav aria-label="Main">
          <NavLinks className="grid" linkClassName="rounded-sm px-4 py-3.5 font-serif text-2xl text-ink hover:bg-ivory-2" onNavigate={() => setOpen(false)} />
        </nav>
        <div className="mt-2 grid gap-2 border-t border-line p-2 pt-4">
          <ButtonLink href="/contact#enquiry" size="lg" onClick={() => setOpen(false)}>
            Book a visit
          </ButtonLink>
          <ButtonLink href={site.contact.phoneHref} size="lg" variant="secondary">
            Call {site.contact.phoneDisplay}
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
