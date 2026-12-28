"use client";

import { Label } from "@/components/ui/Label";
import { useEnquiryTopic } from "@/lib/useEnquiryTopic";

/** Label, heading and intro of the enquiry section; arriving from a service's "Enquire now", they speak to that service. */
export function EnquiryIntro({ title, headingLevel, intro }: { title: string; headingLevel: "h1" | "h2"; intro: string }) {
  const topic = useEnquiryTopic();
  const H = headingLevel;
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
