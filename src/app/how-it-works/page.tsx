import { supportedWatches } from "@/content/care";
import { schedule } from "@/content/hmaas";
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
  { title: "Call us, or leave your number", body: "A Health Manager calls back, answers your questions and books a visit when it suits you." },
  { title: "A nurse visits and listens", body: "Your medical and family history, medicines, past reports and daily routine, all noted at home." },
  { title: "Your starting point is measured", body: "Blood pressure, heart rate, oxygen, weight and the right blood tests give your doctor a baseline." },
  { title: "Your doctor writes your plan", body: "What to watch, what to eat, how to move, what to test next. Then regular care begins." },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        crumb="How it works"
        path="/how-it-works"
        image={heroPhoto("how-it-works", "A nurse checking an older woman’s blood pressure", "65% 35%")}
        title="How we look after you, step by step"
        intro="From the first phone call to the yearly check-up: what happens, who does it, and what you receive."
      />

      <Section tone="surface" labelledBy="start-heading">
        <SectionHeading id="start-heading" title="Getting started" intro="Four steps. You stay at home for all of them." />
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

      <Section tone="green" labelledBy="journey-heading">
        <SectionHeading id="journey-heading" onDark title="What you get, and when" intro="What you experience, what your care team does behind the scenes, and what you receive." />
        <div className="mt-14 overflow-x-auto">
          <table className="w-full min-w-[52rem] border-collapse text-left">
            <thead>
              <tr className="type-label text-white/55">
                <th scope="col" className="pb-4 pr-6 font-medium">How often</th>
                <th scope="col" className="pb-4 pr-6 font-medium">You</th>
                <th scope="col" className="pb-4 pr-6 font-medium">Your care team</th>
                <th scope="col" className="pb-4 font-medium">You receive</th>
              </tr>
            </thead>
            <tbody>
              {schedule.map((r) => (
                <tr key={r.when} className="border-t border-white/12 align-top">
                  <th scope="row" className="py-5 pr-6 font-display text-xl font-medium tracking-[-0.02em] text-ivory">{r.when}</th>
                  <td className="py-5 pr-6 text-white/75">{r.you}</td>
                  <td className="py-5 pr-6 text-white/75">{r.team}</td>
                  <td className="py-5"><span className="type-label inline-block rounded-sm bg-white/10 px-3 py-2 text-gold-300">{r.get}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <YearAtAGlance />

      <Section labelledBy="watch-heading">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-24">
          <h2 id="watch-heading" className="type-h2">
            About the health band
          </h2>
          <div className="space-y-5 text-lg text-ink-soft">
            <p>
              You wear it like a simple wristband. There is no screen and nothing to press. It records heart rate, sleep and steps
              on its own.
            </p>
            <p>
              Your Health Manager reviews the trends every week. The band does not diagnose anything; it helps a nurse or
              doctor decide when to look more closely.
            </p>
            <p>Prefer a smartwatch you already own? We also connect with {supportedWatches.slice(0, -1).join(", ")} and {supportedWatches.at(-1)}.</p>
          </div>
        </div>
      </Section>

      <CareTeam />

      <Section tone="surface" labelledBy="hospital-heading">
        <div className="rounded-lg bg-ivory-2 px-6 py-14 sm:px-12 lg:px-16">
          <h2 id="hospital-heading" className="type-h2 max-w-3xl">
            When a hospital is needed, you won’t be handling it alone
          </h2>
          <p className="measure mt-6 text-lg text-ink-soft">
            Your Health Manager helps around the clock: finding the right hospital and specialist, sending them your history,
            and keeping your family informed. In an emergency, always call 112 first.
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
