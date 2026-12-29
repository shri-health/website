import Link from "next/link";
import { site } from "@/config/site";
import { modelCredits, photoCredits } from "@/content/credits";
import { pageMetadata } from "@/lib/seo";
import { Section } from "@/components/ui/Section";
import { Callback } from "@/components/sections/Callback";
import { PageIntro } from "@/components/sections/PageIntro";

export const metadata = pageMetadata({
  title: "Terms of use",
  description: "The terms for using the Shri Health website.",
  path: "/terms",
});

/* TODO(client): have this reviewed by your legal adviser before launch. */
export default function TermsPage() {
  const attributions = [...photoCredits, ...modelCredits];
  return (
    <>
      <PageIntro crumb="Terms of use" path="/terms" title="Terms of use" intro="The rules for using this website, in plain language." />
      <Section>
        <div className="max-w-3xl space-y-10 text-lg text-ink-soft [&_a]:link [&_h2]:type-h3 [&_h2]:text-ink">
          <div>
            <h2>About this website</h2>
            <p className="mt-3">
              This website is run by {site.legalName}. It explains our home-health membership and lets you ask us to call you
              back. By using it, you agree to these terms.
            </p>
          </div>
          <div>
            <h2>Not for emergencies</h2>
            <p className="mt-3">
              This website and our enquiry form are not monitored for emergencies. If someone is seriously unwell, call 112 or go
              to the nearest hospital.
            </p>
          </div>
          <div>
            <h2>Not medical advice</h2>
            <p className="mt-3">
              Information here is general. It is not a diagnosis or a substitute for advice from a doctor who knows you. Example
              readings and app screens are illustrations.
            </p>
          </div>
          <div>
            <h2>Plans and prices</h2>
            <p className="mt-3">
              Plans, prices and services shown may change and depend on where you live. Your membership is governed by the
              member agreement you sign when you join, which takes precedence over this website.
            </p>
          </div>
          <div>
            <h2>Your enquiry</h2>
            <p className="mt-3">
              Please give accurate details and only share someone else’s details with their permission. How we use them is set
              out in our <Link href="/privacy">privacy policy</Link>.
            </p>
          </div>
          <div>
            <h2>Our content</h2>
            <p className="mt-3">
              The text, design, logo and graphics on this website belong to {site.legalName} or are used with permission. Please
              don’t copy them for commercial use without asking us.
            </p>
          </div>
          <div>
            <h2>Liability</h2>
            <p className="mt-3">
              We work to keep this website accurate and available, but we can’t promise it will always be error-free. To the
              extent the law allows, we are not liable for losses arising from using it.
            </p>
          </div>
          <div>
            <h2>Changes and law</h2>
            <p className="mt-3">
              We may update these terms; the version on this page applies. These terms are governed by the laws of India.
            </p>
          </div>
          <div>
            <h2>Contact</h2>
            <p className="mt-3">
              Questions about these terms: <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a> or{" "}
              <a href={site.contact.phoneHref}>{site.contact.phoneDisplay}</a>.
            </p>
          </div>
        </div>

        {/* Attribution required by the licences of some images and 3D models. */}
        <div className="measure mt-20 border-t border-line pt-6 text-xs leading-relaxed text-ink-muted">
          <p>
            Image and 3D model attributions:{" "}
            {attributions.map((a, i) => (
              <span key={a.file}>
                <a href={a.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-ink">
                  “{a.title}”
                </a>{" "}
                by {a.author} ({a.license}){i < attributions.length - 1 ? "; " : "."}
              </span>
            ))}{" "}
            Health band modelled by {site.legalName}.
          </p>
        </div>
      </Section>
      <Callback source="terms" />
    </>
  );
}
