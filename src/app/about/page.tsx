import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { CareTeam } from "@/components/sections/CareTeam";
import { PageHero } from "@/components/sections/PageHero";
import { heroPhoto } from "@/lib/photos";
import { ImageReveal, Stagger } from "@/components/motion/Scroll";
import { ScrollWords } from "@/components/motion/Interactive";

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
            <Stagger>
              <h2 data-stagger id="why-heading" className="type-h2">
                Why we started
              </h2>
              <p data-stagger className="measure mt-8 text-lg text-ink-soft">
                Too many people meet a doctor only when something has gone wrong. After 60, with children often in another city, we
                believe someone qualified should always be paying attention.
              </p>
            </Stagger>
            <ImageReveal src="/images/photos/about-why.webp" alt="A son with his arms around his father at home" className="mt-12 aspect-[4/3]" />
          </div>
          <figure className="self-start rounded-lg bg-green-900 p-8 text-white sm:p-12 lg:sticky lg:top-32">
            <ScrollWords as="blockquote" text="“We don’t sell health tests. We become your personal health team.”" className="font-display text-[2rem] leading-snug sm:text-[2.4rem]" />
            <figcaption className="mt-10 border-t border-white/15 pt-6">
              <p className="font-semibold">{site.legalName}</p>
            </figcaption>
          </figure>
        </div>
      </Section>

      <div className="px-3">
        <ImageReveal src="/images/photos/about-band.webp" alt="An older couple out for a walk in the park" className="mx-auto h-[55svh] max-w-[90rem] lg:h-[70svh]" sizes="100vw" drift={18} position="center 60%" />
      </div>

      <Section labelledBy="believe-heading">
        <h2 id="believe-heading" className="type-h2">
          What we believe
        </h2>
        <Stagger className="mt-16 grid gap-3 md:grid-cols-2">
          {beliefs.map((b, i) => (
            <div key={b.title} data-stagger className="group rounded-lg border border-line bg-surface p-8 transition-colors duration-500 hover:bg-green-800 hover:text-white lg:p-10">
              <span className="text-lg tabular-nums text-gold-700 group-hover:text-gold-300">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="type-h3 mt-6">{b.title}</h3>
              <p className="mt-3 text-ink-soft group-hover:text-white/75">{b.body}</p>
            </div>
          ))}
        </Stagger>
      </Section>

      <CareTeam />

      <Section tone="surface" labelledBy="about-cta">
        <div className="grid items-center overflow-hidden rounded-lg bg-ivory-2 lg:grid-cols-[1.2fr_1fr]">
          <Stagger className="px-6 py-14 sm:px-12 lg:px-16">
            <h2 data-stagger id="about-cta" className="type-h2 max-w-xl">
              Meet a nurse at home before you decide
            </h2>
            <div data-stagger>
              <ButtonLink href="/contact#enquiry" size="lg" className="mt-10 w-full sm:w-auto">
                Book a home visit
              </ButtonLink>
            </div>
          </Stagger>
          <ImageReveal src="/images/photos/about-nurse.webp" alt="A smiling nurse with her arms around an older woman in a wheelchair" className="aspect-[4/3] h-full rounded-none" radius="0rem" />
        </div>
      </Section>
    </>
  );
}
