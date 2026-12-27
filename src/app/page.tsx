import { site } from "@/config/site";
import { formatRupees, lowestPlan } from "@/content/plans";
import { pageMetadata } from "@/lib/seo";
import { BodyAtlas } from "@/components/body-atlas/BodyAtlas";
import { About, RideBlock, ServicesRail, TeamRail, Why } from "@/components/home/Blocks";
import { ContactBlock } from "@/components/home/ContactBlock";
import { Hero } from "@/components/home/Hero";
import { PlansSection } from "@/components/sections/PlansSection";

export const metadata = pageMetadata({
  description: `Home health care for older adults in ${site.serviceArea}. Nurse visits every 10 days, blood tests at home, monthly doctor consultations and a screenless health band, with a Health Manager on call 24 hours.`,
  path: "/",
});

/*
 * Layout follows the Dantora template (getlayers.ai): ink-helix hero with a
 * picture trail → centred "why" with blur-in words → services rail that
 * scrubs sideways → full-width media panel (our Body Atlas) → about with
 * numbers and a darkening statement → care team rail → plans → contact over
 * the helix. Every block rides up over the one before it.
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Why />
      <ServicesRail />
      <BodyAtlas />
      <About />
      <TeamRail />
      <RideBlock className="z-[60] bg-surface" labelledBy="plans-heading">
        <div className="mx-auto max-w-[90rem] px-4 py-28 sm:px-6 lg:px-10 lg:py-32">
          <PlansSection title="Choose your level of care" intro={`From ${formatRupees(lowestPlan.price)} a month. Every plan includes your Health Manager, three nurse visits a month and a connected health band.`} />
        </div>
      </RideBlock>
      <ContactBlock />
    </>
  );
}
