import Link from "next/link";
import { site } from "@/config/site";
import { faqs } from "@/content/faqs";
import { formatRupees, lowestPlan } from "@/content/plans";
import { pageMetadata } from "@/lib/seo";
import { Section } from "@/components/ui/Section";
import { BandShowcase } from "@/components/band/BandShowcase";
import { BodyAtlas } from "@/components/body-atlas/BodyAtlas";
import { HomeStory } from "@/components/home-story/HomeStory";
import { AppDownload } from "@/components/sections/AppDownload";
import { CareFlow } from "@/components/sections/CareFlow";
import { CareOrbit } from "@/components/sections/CareOrbit";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { FactsMarquee } from "@/components/sections/FactsMarquee";
import { FamilySection } from "@/components/sections/FamilySection";
import { FaqList } from "@/components/sections/FaqList";
import { PlansSection } from "@/components/sections/PlansSection";
import { YearDial } from "@/components/sections/YearDial";

export const metadata = pageMetadata({
  description: `Home health care for older adults in ${site.serviceArea}. Nurse visits every 10 days, blood tests at home, monthly doctor consultations and a screenless health band, with a Health Manager on call 24 hours.`,
  path: "/",
});

/*
 * One creative idea per section, never repeated:
 * 3D picture-book story (hero) → 3D body atlas → type ribbon → pinned band product moment →
 * living system diagram → scroll-swept year rings → orbiting care team → spotlight plan cards →
 * word-by-word quote → accordion → tilting app phone → form.
 */
export default function HomePage() {
  return (
    <>
      <HomeStory />
      <BodyAtlas />
      <FactsMarquee />
      <BandShowcase />
      <CareFlow />
      <YearDial />
      <CareOrbit />
      <Section tone="surface" labelledBy="plans-heading">
        <PlansSection
          title="Straightforward plans"
          intro={`From ${formatRupees(lowestPlan.price)} a month. Every plan includes your Health Manager, three nurse visits a month and a connected health band.`}
        />
        <p className="mt-10">
          <Link href="/plans" className="link font-medium">
            Compare every plan and lab test
          </Link>
        </p>
      </Section>
      <FamilySection />
      <FaqList faqs={faqs.slice(0, 6)} />
      <AppDownload />
      <EnquirySection source="home" />
    </>
  );
}
