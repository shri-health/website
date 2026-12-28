"use client";

import { useId, useState } from "react";
import type { Faq } from "@/content/faqs";
import { site } from "@/config/site";
import { faqSchema } from "@/lib/seo";
import { cn } from "@/lib/cn";
import { JsonLd } from "@/components/seo/JsonLd";
import { Label } from "@/components/ui/Label";
import { RevealText } from "@/components/motion/RevealText";
import { Stagger } from "@/components/motion/Scroll";

/** Accordion that opens smoothly (grid-row animation) and keeps one answer open at a time. */
export function FaqList({ faqs, title = "Questions families ask us" }: { faqs: Faq[]; title?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  const uid = useId();
  return (
    <section aria-labelledby={`${uid}-h`} className="bg-ivory py-16 sm:py-24 lg:py-32">
      <JsonLd data={faqSchema(faqs)} />
      <div className="container-page grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-24">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Label>Questions</Label>
          <RevealText id={`${uid}-h`} text={title} className="type-h2 mt-5" />
          <p className="mt-6 text-lg text-ink-soft">
            Something else on your mind? Call{" "}
            <a href={site.contact.phoneHref} className="link font-medium">
              {site.contact.phoneDisplay}
            </a>
            . A person answers.
          </p>
        </div>
        <Stagger className="border-t border-line" y={24} each={0.07}>
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} data-stagger className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    id={`${uid}-q${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${uid}-a${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center justify-between gap-8 py-6 text-left font-display text-[1.45rem] leading-snug transition-colors hover:text-green-700"
                  >
                    {f.q}
                    <span aria-hidden className={cn("relative grid size-10 shrink-0 place-items-center rounded-full transition-colors duration-300", isOpen ? "bg-green-700 text-white" : "bg-surface ring-1 ring-line group-hover:ring-green-700")}>
                      <span className="absolute h-[1.5px] w-3.5 bg-current" />
                      <span className={cn("absolute h-[1.5px] w-3.5 bg-current transition-transform duration-300", isOpen ? "rotate-0" : "rotate-90")} />
                    </span>
                  </button>
                </h3>
                <div id={`${uid}-a${i}`} role="region" aria-labelledby={`${uid}-q${i}`} className={cn("grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)]", isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                  <div className="overflow-hidden">
                    <p className="measure pb-7 text-ink-soft">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
