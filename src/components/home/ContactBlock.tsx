import { contact } from "@/content/home";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Label } from "@/components/ui/Label";
import { Helix } from "./Helix";
import { RideBlock } from "./Blocks";

/** Contact: the ink helix behind the heading, and a white call-back card on the right. */
export function ContactBlock() {
  return (
    <RideBlock id="enquiry" className="z-[70] overflow-hidden bg-ivory" labelledBy="contact-heading">
      <Helix offsetX={-0.4} tilt={-0.6} count={28000} />
      <div className="relative mx-auto grid min-h-svh max-w-[90rem] items-center gap-12 px-4 py-28 sm:px-6 lg:grid-cols-[1fr_0.85fr] lg:px-10">
        <div className="max-w-xl">
          <Label>{contact.eyebrow}</Label>
          <h2 id="contact-heading" className="type-h2 mt-6">
            {contact.title}
          </h2>
          <p className="mt-8 max-w-md text-lg text-ink-soft">{contact.body}</p>
        </div>
        <div className="rounded-md bg-surface p-7 shadow-[0_30px_60px_-30px_rgb(18_24_22/0.25)] sm:p-9">
          <EnquiryForm source="home" />
        </div>
      </div>
    </RideBlock>
  );
}
