import { supportedWatches } from "@/content/care";
import { pageMetadata } from "@/lib/seo";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import { AppDownload } from "@/components/sections/AppDownload";
import { CareTeam } from "@/components/sections/CareTeam";
import { PageHero } from "@/components/sections/PageHero";
import { YearAtAGlance } from "@/components/sections/YearAtAGlance";
import { heroPhoto } from "@/lib/photos";

export const metadata = pageMetadata({
  title: "How it works",
  description:
    "How Shri Health works: a first visit and health history at home, then nurse visits every 10 days, monthly doctor consultations, lab tests and a screenless health band reviewed by your Health Manager.",
  path: "/how-it-works",
});

const gettingStarted = [
  { title: "Call us", body: "A Health Manager books your first visit." },
  { title: "A nurse visits", body: "Your history, medicines and reports, noted at home." },
  { title: "We measure", body: "Vitals and blood tests set your baseline." },
  { title: "Your plan begins", body: "Your doctor writes it; regular care starts." },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        crumb="How it works"
        path="/how-it-works"
        image={heroPhoto("how-it-works", "A nurse checking an older woman’s blood pressure", "65% 35%")}
        title="How we look after you, step by step"
        intro="From the first call to the yearly check-up."
      />

      <Section tone="surface" labelledBy="start-heading">
        <SectionHeading id="start-heading" title="Getting started" intro="Four steps, all at home." />
        <ol className="mt-16 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2 xl:grid-cols-4">
          {gettingStarted.map((s, i) => (
            <li key={s.title} className="bg-surface p-8">
              <span className="font-display text-2xl tabular-nums text-gold-700">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="type-h3 mt-6">{s.title}</h3>
              <p className="mt-3 text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
      </Section>


      <YearAtAGlance />

      <Section labelledBy="watch-heading">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-24">
          <h2 id="watch-heading" className="type-h2">
            About the health band
          </h2>
          <p className="measure text-lg text-ink-soft lg:pt-3">
            A screenless wristband that records heart rate, sleep and activity. Your Health Manager reviews it every week. Already
            have a smartwatch? We connect with {supportedWatches.slice(0, -1).join(", ")} and {supportedWatches.at(-1)}.
          </p>
        </div>
      </Section>

      <CareTeam />

      <Section tone="surface" labelledBy="hospital-heading">
        <div className="rounded-lg bg-ivory-2 px-6 py-14 sm:px-12 lg:px-16">
          <h2 id="hospital-heading" className="type-h2 max-w-3xl">
            When a hospital is needed, you won’t be handling it alone
          </h2>
          <p className="measure mt-6 text-lg text-ink-soft">
            We find the right hospital, send your history and keep your family informed. In an emergency, call 112 first.
          </p>
          <ButtonLink href="/contact#enquiry" size="lg" className="mt-10">
            Book a home visit
          </ButtonLink>
        </div>
      </Section>

      <AppDownload />
    </>
  );
}
