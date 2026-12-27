import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { CareTeam } from "@/components/sections/CareTeam";
import { PageHero } from "@/components/sections/PageHero";
import { heroPhoto } from "@/lib/photos";

export const metadata = pageMetadata({
  title: "About us",
  description:
    "Shri Health gives older adults and their families a personal health team that stays with them all year: nurses, doctors, nutritionists and a dedicated Health Manager.",
  path: "/about",
});

const beliefs = [
  {
    title: "Prevention beats emergencies",
    body: "Regular checks catch warning signs while they are small.",
  },
  {
    title: "Care should come to you",
    body: "Nurses, samples and most consultations happen at home.",
  },
  {
    title: "People decide, technology helps",
    body: "Data helps us notice; a nurse or doctor decides.",
  },
  {
    title: "No one should face their health alone",
    body: "A weekly call from someone who knows you matters.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumb="About us"
        path="/about"
        image={heroPhoto("about", "An older couple smiling together at home", "60% 30%")}
        title="We don’t just hand you a report. We stay with you all year."
        intro="A personal health team for older adults and their families."
      />

      <Section tone="surface" labelledBy="why-heading">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <h2 id="why-heading" className="type-h2">
              Why we started
            </h2>
            <p className="measure mt-8 text-lg text-ink-soft">
              Too many people meet a doctor only when something has gone wrong. After 60, with children often in another city, we
              believe someone qualified should always be paying attention.
            </p>
          </div>
          <figure className="self-start rounded-lg bg-green-900 p-8 text-white sm:p-12">
            <blockquote className="font-display text-[2rem] leading-snug sm:text-[2.4rem]">
              “We don’t sell health tests. We become your personal health team.”
            </blockquote>
            <figcaption className="mt-10 border-t border-white/15 pt-6">
              <p className="font-semibold">{site.legalName}</p>
            </figcaption>
          </figure>
        </div>
      </Section>

      <Section labelledBy="believe-heading">
        <h2 id="believe-heading" className="type-h2">
          What we believe
        </h2>
        <div className="mt-16 grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2">
          {beliefs.map((b) => (
            <div key={b.title} className="bg-surface p-8 lg:p-10">
              <h3 className="type-h3">{b.title}</h3>
              <p className="mt-3 text-ink-soft">{b.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <CareTeam />

      <Section tone="surface" labelledBy="about-cta">
        <div className="flex flex-col items-start gap-8 rounded-lg bg-ivory-2 px-6 py-14 sm:px-12 lg:flex-row lg:items-center lg:justify-between lg:px-16">
          <h2 id="about-cta" className="type-h2 max-w-2xl">
            Meet a nurse at home before you decide
          </h2>
          <ButtonLink href="/contact#enquiry" size="lg">
            Book a home visit
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
