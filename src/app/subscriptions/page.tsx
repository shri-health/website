import { formatRupees, lowestPlan } from "@/content/plans";
import { pageMetadata, plansSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Callback } from "@/components/sections/Callback";
import { PageIntro } from "@/components/sections/PageIntro";
import { PlansSection } from "@/components/sections/PlansSection";
import { Comparison, Exclusions, Screening } from "@/components/sections/SubscriptionSections";
import { Section } from "@/components/ui/Section";

export const metadata = pageMetadata({
  title: "Subscriptions",
  description: `Quarterly, monthly, six-monthly and yearly health management memberships from ${formatRupees(lowestPlan.price)} a month, with Path-Lab screening panels and a clear list of what is not covered.`,
  path: "/subscriptions",
});

export default function SubscriptionsPage() {
  return (
    <>
      <JsonLd data={plansSchema()} />
      <PageIntro
        crumb="Subscriptions"
        path="/subscriptions"
        title="Choose the care that suits you."
        intro="Quarterly packs, or monthly, six-monthly and yearly memberships. Every pack includes a dedicated Health Manager and scheduled clinical support."
        secondary={{ href: "#screening", label: "See the lab tests" }}
      />
      <Section labelledBy="plans-heading">
        <PlansSection detailed title="Six ways to be looked after." intro={`From ${formatRupees(lowestPlan.price)} a month. Use the switch to see long-term or quarterly packs.`} />
      </Section>
      <Comparison />
      <Screening />
      <Exclusions />
      <Callback source="subscriptions" />
    </>
  );
}
