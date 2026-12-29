import { formatRupees, lowestPlan } from "@/content/plans";
import { pageMetadata } from "@/lib/seo";
import { Hero } from "@/components/home/Hero";
import { Callback } from "@/components/sections/Callback";
import { Problem, Solution } from "@/components/sections/HomeSections";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { PlansSection } from "@/components/sections/PlansSection";
import { Section } from "@/components/ui/Section";

export const metadata = pageMetadata({
  description:
    "Shri Healthcare is Health Management as a Service: a yearly membership with a dedicated Health Manager, nurse visits every 10 days, wearable tracking, periodic assessments and coordination with the hospitals you choose.",
  path: "/",
});

/* Home, one simple scroll: promise → problem → solution → how it works (with the body scan) → subscriptions → callback. */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Problem />
      <Solution />
      <HowItWorks />
      <Section tone="ivory" labelledBy="plans-heading">
        <PlansSection title="Six ways to be looked after." intro={`From ${formatRupees(lowestPlan.price)} a month. Every pack includes a dedicated Health Manager and scheduled clinical support.`} />
      </Section>
      <Callback source="home" />
    </>
  );
}
