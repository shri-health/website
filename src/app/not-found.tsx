import { site } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

export default function NotFound() {
  return (
    <Section className="!pt-40">
      <div className="measure">
        <h1 className="type-hero">This page could not be found</h1>
        <p className="mt-5 text-lg text-ink-soft">
          The link may be old or mistyped. You can go back to the home page, or call us and we will help straight away.
        </p>
        <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
          <ButtonLink href="/" size="lg">
            Go to the home page
          </ButtonLink>
          <ButtonLink href={site.contact.phoneHref} size="lg" variant="soft">
            Call {site.contact.phoneDisplay}
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
