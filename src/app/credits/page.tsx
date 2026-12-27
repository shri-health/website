import { modelCredits } from "@/content/credits";
import { pageMetadata } from "@/lib/seo";
import { Section } from "@/components/ui/Section";
import { PageHero } from "@/components/sections/PageHero";

export const metadata = pageMetadata({
  title: "3D model credits",
  description: "The open-source 3D models used on the Shri Health website, with their authors and licences.",
  path: "/credits",
});

export default function CreditsPage() {
  return (
    <>
      <PageHero crumb="3D model credits" path="/credits" title="3D model credits" intro="The 3D people, furniture and anatomy on this site are open-source models, recoloured for our story. Thank you to their creators." />
      <Section tone="surface">
        <ul className="divide-y divide-line border-y border-line">
          {modelCredits.map((m) => (
            <li key={m.file} className="grid gap-1 py-4 sm:grid-cols-[1.2fr_1fr_8rem] sm:items-baseline sm:gap-6">
              <a href={m.source} target="_blank" rel="noopener noreferrer" className="link">
                {m.title}
              </a>
              <span className="text-ink-soft">{m.author}</span>
              <span className="text-sm text-ink-muted">{m.license}</span>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-ink-soft">
          CC-BY 3.0 models are used under the Creative Commons Attribution 3.0 licence; CC0 models are public domain. All were sourced through poly.pizza.
        </p>
      </Section>
    </>
  );
}
