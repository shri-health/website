import { supportedWatches } from "@/content/care";
import { pageMetadata } from "@/lib/seo";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import { AppDownload } from "@/components/sections/AppDownload";
import { CareTeam } from "@/components/sections/CareTeam";
import { PageHero } from "@/components/sections/PageHero";
import { YearAtAGlance } from "@/components/sections/YearAtAGlance";
import { heroPhoto } from "@/lib/photos";
import { ImageReveal, PulseLine, Stagger, StepTimeline } from "@/components/motion/Scroll";

export const metadata = pageMetadata({
  title: "How it works",
  description:
    "How Shri Health works: a first visit and health history at home, then nurse visits every 10 days, monthly doctor consultations, lab tests and a screenless health band reviewed by your Health Manager.",
  path: "/how-it-works",
});

const gettingStarted = [
  { title: "Call us", body: "A Health Manager books your first visit.", img: "/images/photos/hero-contact.webp", alt: "A care coordinator on a call", position: "70% 30%" },
  { title: "A nurse visits", body: "Your history, medicines and reports, noted at home.", img: "/images/photos/nurse-visit.webp", alt: "A nurse checking an older man’s blood pressure at home" },
  { title: "We measure", body: "Vitals and blood tests set your baseline.", img: "/images/photos/lab-test.webp", alt: "A blood sample being taken at home", position: "40% center" },
  { title: "Your plan begins", body: "Your doctor writes it; regular care starts.", img: "/images/photos/doctor-consult.webp", alt: "A doctor reassuring an older woman" },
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
        <StepTimeline steps={gettingStarted} />
      </Section>


      <YearAtAGlance />

      <Section labelledBy="watch-heading">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-24">
          <Stagger>
            <h2 data-stagger id="watch-heading" className="type-h2">
              About the health band
            </h2>
            <p data-stagger className="measure mt-6 text-lg text-ink-soft">
              A screenless wristband that records heart rate, sleep and activity. Your Health Manager reviews it every week. Already
              have a smartwatch? We connect with {supportedWatches.slice(0, -1).join(", ")} and {supportedWatches.at(-1)}.
            </p>
          </Stagger>
          <div className="rounded-lg bg-green-900 p-8 text-scan sm:p-10">
            <div className="flex items-center justify-between text-white">
              <span className="text-sm text-white/60">Resting heart rate</span>
              <span className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm">
                <span className="size-1.5 animate-pulse rounded-full bg-scan" /> Live from the band
              </span>
            </div>
            <p className="mt-3 text-5xl tracking-[-0.03em] text-white tabular-nums">
              72 <span className="text-xl text-white/60">bpm</span>
            </p>
            <PulseLine className="mt-8" />
            <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-6 text-white">
              {[
                ["Sleep", "7 h 10 m"],
                ["Oxygen", "98%"],
                ["Steps", "4,210"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-sm text-white/55">{k}</dt>
                  <dd className="mt-1 text-xl tabular-nums">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <CareTeam />

      <Section tone="surface" labelledBy="hospital-heading">
        <div className="grid items-center gap-10 overflow-hidden rounded-lg bg-ivory-2 lg:grid-cols-2">
          <ImageReveal src="/images/photos/checkup.webp" alt="A nurse checking an older man’s blood pressure with his wife beside him" className="aspect-[4/3] rounded-none lg:aspect-auto lg:h-full lg:min-h-[28rem]" radius="0rem" />
          <Stagger className="px-6 pb-12 sm:px-12 lg:py-14 lg:pl-4 lg:pr-16">
            <h2 data-stagger id="hospital-heading" className="type-h2">
              When a hospital is needed, you won’t be handling it alone
            </h2>
            <p data-stagger className="measure mt-6 text-lg text-ink-soft">
              We find the right hospital, send your history and keep your family informed. In an emergency, call 112 first.
            </p>
            <div data-stagger>
              <ButtonLink href="/contact#enquiry" size="lg" className="mt-10">
                Book a home visit
              </ButtonLink>
            </div>
          </Stagger>
        </div>
      </Section>

      <AppDownload />
    </>
  );
}
