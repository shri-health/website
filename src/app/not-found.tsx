import { site } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

export default function NotFound() {
  return (
    <Section>
      <div className="max-w-2xl">
        <h1 className="type-hero">This page could not be found</h1>
        <p className="mt-5 text-lg text-ink-soft">
          The link may be old or mistyped. You can go back to the home page, or call us and we will help straight away.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/" size="lg">
            Go to the home page
          </ButtonLink>
          <ButtonLink href="/#enquiry" size="lg" variant="outline">
            Request a callback
          </ButtonLink>
          <ButtonLink href={site.contact.phoneHref} size="lg" variant="outline">
            Call {site.contact.phoneDisplay}
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
