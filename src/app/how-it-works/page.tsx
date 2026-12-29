import { pageMetadata } from "@/lib/seo";
import { Callback } from "@/components/sections/Callback";
import { Features, YearSchedule } from "@/components/sections/CareSections";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { PageIntro } from "@/components/sections/PageIntro";

export const metadata = pageMetadata({
  title: "How it works",
  description: "Onboarding, a baseline assessment and a personalised plan, then a year of daily tracking, nurse visits every 10 days, monthly physician reviews and a yearly comprehensive assessment.",
  path: "/how-it-works",
});

export default function HowItWorksPage() {
  return (
    <>
      <PageIntro
        crumb="How it works"
        path="/how-it-works"
        title="A planned year of care, built around you."
        intro="Three steps to set up your membership, then a regular schedule of checks that carries on all year."
        secondary={{ href: "/subscriptions", label: "See the subscriptions" }}
      />
      <HowItWorks detailed />
      <YearSchedule />
      <Features />
      <Callback source="how-it-works" />
    </>
  );
}
