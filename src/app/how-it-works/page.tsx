import { pageMetadata } from "@/lib/seo";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import { AppDownload } from "@/components/sections/AppDownload";
import { CareTeam } from "@/components/sections/CareTeam";
import { PageHero } from "@/components/sections/PageHero";
import { YearAtAGlance } from "@/components/sections/YearAtAGlance";
import { heroPhoto, photo } from "@/lib/photos";
import { ImageReveal, Stagger, StackSteps } from "@/components/motion/Scroll";
import { BandFeature } from "@/components/sections/BandFeature";

export const metadata = pageMetadata({
  title: "How it works",
  description:
    "How Shri Health works: a first visit and health history at home, then nurse visits every 10 days, monthly doctor consultations, lab tests and a screenless health band reviewed by your Health Manager.",
  path: "/how-it-works",
});

const gettingStarted = [
  { title: "Call us", body: "Tell us about yourself or your parent. A Health Manager books your first visit.", points: ["Free first call", "24 hours a day"], img: photo("step-call"), alt: "A care coordinator taking a call" },
  { title: "A nurse visits", body: "Your history, medicines and old reports, noted calmly at home.", points: ["At your home", "About an hour"], img: photo("step-nurse"), alt: "A nurse visiting an older person at home", position: "center 30%" },
  { title: "We measure", body: "Vitals and blood tests give your doctor a clear starting point.", points: ["Blood pressure", "Sugar", "Blood tests"], img: photo("step-measure"), alt: "A nurse measuring blood pressure" },
  { title: "Your plan begins", body: "Your doctor writes your plan, and regular care starts.", points: ["Doctor-led plan", "Band connected"], img: photo("step-plan"), alt: "A doctor talking with an older patient" },
];

export default function HowItWorksPage() {
  const hospital = photo("hospital-help");
  return (
    <>
      <PageHero
        crumb="How it works"
        path="/how-it-works"
        image={heroPhoto("how-it-works", "A nurse checking an older woman’s blood pressure", "65% 35%")}
        title="How we look after you, step by step"
        intro="From the first call to the yearly check-up."
      />

      {/* The step deck ends with its own room (see StackSteps), so no bottom padding here. */}
      <Section tone="surface" labelledBy="start-heading" className="!pb-0">
        <SectionHeading id="start-heading" title="Getting started" intro="Four steps, all at home." />
        <StackSteps steps={gettingStarted} />
      </Section>

      <YearAtAGlance />

      <Section labelledBy="watch-heading">
        <BandFeature img={photo("band-wrist")} alt="A health band worn on the wrist" />
      </Section>

      <CareTeam />

      <Section tone="surface" labelledBy="hospital-heading">
        <div className={`grid items-center gap-10 overflow-hidden rounded-lg bg-ivory-2 ${hospital ? "lg:grid-cols-2" : ""}`}>
          {hospital && <ImageReveal src={hospital} alt="A care team member helping an older patient" className="aspect-[4/3] rounded-none lg:aspect-auto lg:h-full lg:min-h-[28rem]" radius="0rem" />}
          <Stagger className={hospital ? "px-6 pb-12 sm:px-12 lg:py-14 lg:pl-4 lg:pr-16" : "px-6 py-12 sm:px-12 lg:py-16"}>
            <h2 data-stagger id="hospital-heading" className="type-h2">
              When a hospital is needed, you won’t be handling it alone
            </h2>
            <p data-stagger className="measure mt-6 text-lg text-ink-soft">
              We find the right hospital, send your history and keep your family informed. In an emergency, call 112 first.
            </p>
            <div data-stagger>
              <ButtonLink href="/contact#enquiry" size="lg" className="mt-10 w-full sm:w-auto">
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
