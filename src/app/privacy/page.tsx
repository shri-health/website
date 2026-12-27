import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { Section } from "@/components/ui/Section";
import { PageHero } from "@/components/sections/PageHero";

export const metadata = pageMetadata({
  title: "Privacy policy",
  description: "How Shri Health collects, uses and protects the details you share through this website.",
  path: "/privacy",
});

/* TODO(client): have this reviewed by your legal adviser (DPDP Act 2023) before launch. */
export default function PrivacyPage() {
  return (
    <>
      <PageHero crumb="Privacy policy" path="/privacy" title="Privacy policy" intro="This page explains what happens to the details you share with us through this website, in plain language." />
      <Section>
        <div className="measure space-y-10 text-lg text-ink-soft [&_a]:link [&_h2]:type-h3 [&_h2]:text-ink">
          <div>
            <h2>What we collect</h2>
            <p className="mt-3">
              When you send an enquiry, we collect your name, mobile number, and anything else you choose to tell us, such
              as your city or who the care is for. We do not ask for medical records on this website.
            </p>
          </div>
          <div>
            <h2>How we use it</h2>
            <p className="mt-3">
              Only to call you back about your enquiry and, if you join, to arrange your care. We never sell your details
              or share them for advertising.
            </p>
          </div>
          <div>
            <h2>Health information</h2>
            <p className="mt-3">
              If you become a member, your health information is handled by your care team under a separate member
              agreement, with your consent. You can ask to see, correct or delete it at any time.
            </p>
          </div>
          <div>
            <h2>Cookies</h2>
            <p className="mt-3">
              This website remembers your text-size choice on your own device. It does not use advertising cookies.
            </p>
          </div>
          <div>
            <h2>Contact</h2>
            <p className="mt-3">
              For any privacy question, write to <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a> or call{" "}
              <a href={site.contact.phoneHref}>{site.contact.phoneDisplay}</a>.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
