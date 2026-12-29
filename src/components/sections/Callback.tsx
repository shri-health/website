"use client";

import { useEffect } from "react";
import { site } from "@/config/site";
import { cta } from "@/content/hmaas";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { useEnquiryTopic } from "@/lib/useEnquiryTopic";

/**
 * The call to action at the foot of every page: what happens after you ask,
 * and the callback form. Arriving from a plan's "Ask about" button, the
 * heading names that plan.
 */
export function Callback({ source }: { source: string }) {
  const topic = useEnquiryTopic();

  // A plan button changes the address without reloading; bring the form into view.
  useEffect(() => {
    if (topic && window.location.hash === "#enquiry") document.getElementById("enquiry")?.scrollIntoView({ block: "start" });
  }, [topic]);

  return (
    <section id="enquiry" aria-labelledby="enquiry-heading" className="scroll-mt-16 border-t border-line/70 bg-ivory py-20 lg:py-24">
      <div className="container-page grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <p className="eyebrow">{topic?.label ?? cta.eyebrow}</p>
          <h2 id="enquiry-heading" className="type-h2 mt-3">
            {topic?.heading ?? cta.title}
          </h2>
          <p className="mt-4 leading-relaxed text-ink-soft">{topic?.intro ?? cta.body}</p>
          <ol className="mt-8 space-y-4 border-t border-line pt-6">
            {cta.steps.map((s, i) => (
              <li key={s} className="flex gap-4 text-[15px] text-ink">
                <span className="font-display text-sm text-green-700">{String(i + 1).padStart(2, "0")}</span>
                {s}
              </li>
            ))}
          </ol>
          <p className="mt-8 text-[15px] text-ink-soft">
            Prefer to talk now? Call{" "}
            <a href={site.contact.phoneHref} className="link whitespace-nowrap">
              {site.contact.phoneDisplay}
            </a>
            .
          </p>
        </div>
        <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <EnquiryForm source={source} />
        </div>
      </div>
    </section>
  );
}
