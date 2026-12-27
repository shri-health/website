import { modelCredits, photoCredits, type ModelCredit, type PhotoCredit } from "@/content/credits";
import { pageMetadata } from "@/lib/seo";
import { Section } from "@/components/ui/Section";
import { PageHero } from "@/components/sections/PageHero";

export const metadata = pageMetadata({
  title: "Image and 3D model credits",
  description: "The openly licensed photographs and 3D models used on the Shri Health website, with their authors and licences.",
  path: "/credits",
});

function CreditList({ items }: { items: (ModelCredit | PhotoCredit)[] }) {
  return (
    <ul className="mt-8 divide-y divide-line border-y border-line">
      {items.map((m) => (
        <li key={m.file} className="grid gap-1 py-4 sm:grid-cols-[1.2fr_1fr_8rem] sm:items-baseline sm:gap-6">
          <a href={m.source} target="_blank" rel="noopener noreferrer" className="link">
            {m.title}
          </a>
          <span className="text-ink-soft">{m.author}</span>
          <span className="text-sm text-ink-muted">{m.license}</span>
        </li>
      ))}
    </ul>
  );
}

export default function CreditsPage() {
  return (
    <>
      <PageHero crumb="Credits" path="/credits" title="Image and 3D model credits" intro="Some of the images and the 3D anatomy on this site are openly licensed work by other people. Thank you to their creators." />
      <Section tone="surface">
        {photoCredits.length > 0 && (
          <>
            <h2 className="type-h3">Photographs</h2>
            <CreditList items={photoCredits} />
            <p className="mb-16 mt-6 text-ink-soft">Used under the licences listed and resized for the web. People shown are not Shri Health members or staff.</p>
          </>
        )}
        <h2 className="type-h3">3D models</h2>
        <CreditList items={modelCredits} />
        <p className="mt-6 text-ink-soft">
          CC-BY 3.0 models are used under the Creative Commons Attribution 3.0 licence, sourced through poly.pizza. The health band is modelled in code by Shri Health.
        </p>
      </Section>
    </>
  );
}
