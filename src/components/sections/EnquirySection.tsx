import { site } from "@/config/site";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Section } from "@/components/ui/Section";
import { Label } from "@/components/ui/Label";
import { cn } from "@/lib/cn";

/** Enquiry form with direct contact beside it. Used on the home, plans and contact pages. */
export function EnquirySection({ source, title = "Book a home visit", headingLevel = "h2", className }: { source: string; title?: string; headingLevel?: "h1" | "h2"; className?: string }) {
  const H = headingLevel;
  return (
    <Section id="enquiry" labelledBy="enquiry-heading" className={cn("scroll-mt-24", className)}>
      <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-24">
        <div>
          <Label>Start here</Label>
          <H id="enquiry-heading" className={headingLevel === "h1" ? "type-hero mt-6" : "type-h2 mt-6"}>
            {title}
          </H>
          <p className="measure mt-6 text-lg text-ink-soft">
            Leave your number and a Health Manager will call you back. A nurse can then visit to check your health at home,
            and we’ll explain which plan fits, with no obligation to join.
          </p>
          <div className="mt-10 border-t border-line pt-8">
            <p className="text-ink-muted">Rather talk now?</p>
            <a href={site.contact.phoneHref} className="mt-1 block font-display text-4xl tabular-nums text-green-700 hover:underline">
              {site.contact.phoneDisplay}
            </a>
            <p className="mt-2 text-ink-soft">
              Answered 24 hours, every day. Or{" "}
              <a href={site.contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="link">
                message us on WhatsApp
              </a>
              .
            </p>
          </div>
        </div>
        <div className="rounded-lg border border-line bg-surface p-6 sm:p-10">
          <EnquiryForm source={source} />
        </div>
      </div>
    </Section>
  );
}
