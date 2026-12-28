import { ButtonLink } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";
import { ScrollWords } from "@/components/motion/Interactive";

const points = [
  { title: "You hear about every visit", body: "With your parent’s permission, visit notes and doctor-reviewed reports come to you too." },
  { title: "Someone watches the trends", body: "If their heart rate or sleep changes, a person notices and calls them before it grows." },
  { title: "Help is one call away", body: "Their Health Manager answers day and night, and steps in when a hospital is needed." },
];

/** For the sons and daughters who choose care for their parents. The quote lights up word by word as you scroll. */
export function FamilySection() {
  return (
    <section aria-labelledby="family-heading" className="relative overflow-hidden bg-green-900 py-28 text-white lg:py-40">
      {/* Soft halftone halo, the only decoration */}
      <div aria-hidden className="pointer-events-none absolute -right-40 top-1/2 size-[48rem] -translate-y-1/2 rounded-full opacity-40 [background-image:radial-gradient(rgb(224_197_141/0.5)_1px,transparent_1.5px)] [background-size:14px_14px] [mask-image:radial-gradient(circle,#000,transparent_65%)]" />
      <div className="container-page relative">
        <Label onDark>For families</Label>
        <h2 id="family-heading" className="sr-only">
          For families living away from their parents
        </h2>
        <ScrollWords
          as="blockquote"
          text="“Mummy always says she’s fine.” If you live in another city, you can’t be at every check-up. We can, and you’ll know how she really is."
          className="mt-8 max-w-5xl font-display text-[clamp(2rem,1.2rem+3vw,4rem)] leading-[1.12] tracking-tight"
        />
        <div className="mt-16 grid gap-10 border-t border-white/15 pt-10 md:grid-cols-3">
          {points.map((p) => (
            <div key={p.title}>
              <h3 className="type-h3">{p.title}</h3>
              <p className="mt-2 text-white/65">{p.body}</p>
            </div>
          ))}
        </div>
        <ButtonLink href="/contact#enquiry" size="lg" variant="soft" className="mt-14 w-full sm:w-auto">
          Talk to us about your parents
        </ButtonLink>
      </div>
    </section>
  );
}
