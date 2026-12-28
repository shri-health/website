import { faqs } from "@/content/faqs";
import { exclusions, formatRupees, labPanels, lowestPlan } from "@/content/plans";
import { pageMetadata, plansSchema } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { FaqList } from "@/components/sections/FaqList";
import { PageHero } from "@/components/sections/PageHero";
import { PlansSection } from "@/components/sections/PlansSection";
import { heroPhoto } from "@/lib/photos";
import { ImageReveal, Stagger } from "@/components/motion/Scroll";

export const metadata = pageMetadata({
  title: "Plans and prices",
  description: `Shri Health membership plans from ${formatRupees(lowestPlan.price)} a month. Compare General, Complete and Total Care, or quarterly Silver, Gold and Platinum Care, with every lab test listed.`,
  path: "/plans",
});

const panelOrder = ["general", "advanced", "exclusive", "executive"] as const;

export default function PlansPage() {
  return (
    <>
      <JsonLd data={plansSchema()} />
      <PageHero
        crumb="Plans and prices"
        path="/plans"
        image={heroPhoto("plans", "A daughter and her elderly mother looking at a tablet together", "62% 40%")}
        title="Plans and prices"
        intro="Every plan includes a Health Manager, nurse visits at home and a health band."
      />

      <Section tone="surface" labelledBy="plans-heading" className="!pt-16 lg:!pt-24">
        <PlansSection detailed title="Choose how you’d like to pay" intro="Long-term plans add more doctor time." />
      </Section>

      <Section labelledBy="labs-heading">
        <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-24">
          <div>
            <h2 id="labs-heading" className="type-h2">
              Every lab test, listed
            </h2>
            <p className="measure mt-6 text-lg text-ink-soft">Samples are collected at home.</p>
            <ImageReveal src="/images/photos/plans-lab.webp" alt="A lab technician holding a blood sample tube over a rack of samples" className="mt-10 aspect-[4/3]" position="55% center" />
          </div>
          <Stagger className="self-start border-t border-line">
            {panelOrder.map((id) => {
              const panel = labPanels[id];
              const total = panel.groups.reduce((n, g) => n + g.tests.length, 0);
              return (
                <details key={id} id={`lab-${id}`} data-stagger className="group scroll-mt-28 border-b border-line">
                  <summary className="flex cursor-pointer items-center justify-between gap-6 py-6">
                    <span className="font-display text-[1.5rem]">{panel.name}</span>
                    <span className="shrink-0 text-ink-muted">
                      {total} tests<span className="group-open:hidden">, show</span>
                      <span className="hidden group-open:inline">, hide</span>
                    </span>
                  </summary>
                  <div className="pb-8">
                    {panel.groups.map((g) => (
                      <div key={g.title ?? "tests"} className="mt-2 first:mt-0">
                        {g.title && <h3 className="mb-2 mt-4 font-semibold">{g.title}</h3>}
                        <ul className="grid gap-x-8 gap-y-1.5 text-ink-soft sm:grid-cols-2">
                          {g.tests.map((t) => (
                            <li key={t}>{t}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </details>
              );
            })}
          </Stagger>
        </div>
      </Section>

      <Section tone="surface" labelledBy="excl-heading">
        <div className="grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-24">
          <div>
            <h2 id="excl-heading" className="type-h2">
              What plans don’t cover
            </h2>
            <p className="measure mt-6 text-lg text-ink-soft">
              A care membership, not insurance. Keep your health cover.
            </p>
          </div>
          <Stagger as="ul" className="divide-y divide-line border-y border-line" y={20} each={0.06}>
            {exclusions.map((e) => (
              <li key={e} data-stagger className="flex gap-4 py-4 text-ink-soft">
                <span aria-hidden className="mt-[0.55em] h-px w-4 shrink-0 bg-ink-muted" />
                {e}
              </li>
            ))}
          </Stagger>
        </div>
      </Section>

      <FaqList faqs={faqs.filter((f) => /insurance|parents|smartphone|areas/i.test(f.q))} title="Questions about plans" />
      <EnquirySection source="plans" title="Not sure which plan fits?" />
    </>
  );
}
