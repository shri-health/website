import Link from "next/link";
import { site } from "@/config/site";
import { faqs } from "@/content/faqs";
import { formatRupees, lowestPlan } from "@/content/plans";
import { pageMetadata } from "@/lib/seo";
import { Section } from "@/components/ui/Section";
import { BandShowcase } from "@/components/band/BandShowcase";
import { BodyAtlas } from "@/components/body-atlas/BodyAtlas";
import { AppDownload } from "@/components/sections/AppDownload";
import { CareFlow } from "@/components/sections/CareFlow";
import { CareOrbit } from "@/components/sections/CareOrbit";
import { Comparison } from "@/components/sections/Comparison";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { FamilySection } from "@/components/sections/FamilySection";
import { FaqList } from "@/components/sections/FaqList";
import { HomeHero } from "@/components/sections/HomeHero";
import { PlansSection } from "@/components/sections/PlansSection";
import { Cadence, Features, Problems, SolutionProcess, Vision } from "@/components/sections/StorySections";

export const metadata = pageMetadata({
  description: `Home health care for older adults in ${site.serviceArea}. Nurse visits every 10 days, blood tests at home, monthly doctor consultations and a screenless health band, with a Health Manager on call 24 hours.`,
  path: "/",
});

/*
 * One idea per section, never repeated (see WEBSITE_GUIDE.md §4):
 * still hero + services ribbon → vision (words light up) → problem rows (fill on hover) →
 * solution + process (line draws) → Body Atlas (3D) → cadence tabs → wristband (pinned 3D) →
 * features bento (spotlight) → care diagram (flowing lines) → comparison table → plans →
 * team orbit → family quote → FAQ → app → enquiry.
 */
export default function HomePage() {
  return (
    <>
      <HomeHero />
      <Vision />
      <Problems />
      <SolutionProcess />
      <BodyAtlas />
      <Cadence />
      <BandShowcase />
      <Features />
      <CareFlow />
      <Comparison />
      <Section tone="surface" labelledBy="plans-heading">
        <PlansSection
          title="Choose your level of care"
          intro={`From ${formatRupees(lowestPlan.price)} a month. Every plan includes your Health Manager, three nurse visits a month and a connected health band.`}
        />
        <p className="mt-10">
          <Link href="/plans" className="link font-medium">
            Compare every plan and lab test
          </Link>
        </p>
      </Section>
      <CareOrbit />
      <FamilySection />
      <FaqList faqs={faqs.slice(0, 6)} />
      <AppDownload />
      <EnquirySection source="home" />
    </>
  );
}
