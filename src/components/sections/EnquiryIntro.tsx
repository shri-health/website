"use client";

import { useEffect } from "react";
import { Label } from "@/components/ui/Label";
import { useEnquiryTopic } from "@/lib/useEnquiryTopic";

/** Bring the enquiry section into view; phones can otherwise restore an older scroll position over the #enquiry jump. */
function showEnquiry() {
  const el = document.getElementById("enquiry");
  if (!el || window.location.hash !== "#enquiry") return;
  const lenis = (window as Window & { __lenis?: { scrollTo: (t: HTMLElement, o: object) => void } }).__lenis;
  if (lenis) lenis.scrollTo(el, { offset: -88, immediate: true, force: true });
  else el.scrollIntoView({ block: "start" });
}

/** Label, heading and intro of the enquiry section; arriving from a service's "Enquire now", they speak to that service. */
export function EnquiryIntro({ title, headingLevel, intro }: { title: string; headingLevel: "h1" | "h2"; intro: string }) {
  const topic = useEnquiryTopic();
  const H = headingLevel;

  // On arrival (and on each new topic, or a page restored by Back/Forward), land on the form,
  // after the browser has had its own go at restoring scroll.
  useEffect(() => {
    const land = () => requestAnimationFrame(() => requestAnimationFrame(showEnquiry));
    const settle = setTimeout(showEnquiry, 350);
    land();
    const onShow = (e: PageTransitionEvent) => e.persisted && land();
    window.addEventListener("pageshow", onShow);
    return () => {
      clearTimeout(settle);
      window.removeEventListener("pageshow", onShow);
    };
  }, [topic]);
  return (
    <>
      <Label>{topic?.label ?? "Start here"}</Label>
      <H id="enquiry-heading" className={headingLevel === "h1" ? "type-hero mt-6" : "type-h2 mt-6"}>
        {topic?.heading ?? title}
      </H>
      <p className="measure mt-6 text-lg text-ink-soft">{topic?.intro ?? intro}</p>
    </>
  );
}
