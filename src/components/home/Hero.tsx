import { hero } from "@/content/home";
import { ButtonLink } from "@/components/ui/Button";
import { Label } from "@/components/ui/Label";
import { Helix } from "./Helix";

/** Hero: a rounded mint panel with the ink helix on the right. */
export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative z-0 overflow-hidden rounded-b-lg bg-ivory">
      <Helix className="opacity-60 lg:opacity-100" />

      <div className="relative z-20 mx-auto flex min-h-svh max-w-[90rem] flex-col px-4 pb-8 pt-36 sm:px-6 lg:px-10 lg:pt-44">
        <div className="max-w-[46rem]">
          <Label>{hero.eyebrow}</Label>
          <h1 id="hero-heading" className="type-hero mt-7">
            {hero.title}
          </h1>
          <p className="mt-8 max-w-[33rem] text-lg leading-relaxed text-ink-soft">{hero.body}</p>
        </div>

        <div className="mt-auto pt-16">
          <div className="border-t border-ink/10 pt-8 lg:flex lg:items-end lg:justify-between lg:gap-10">
            <div>
              <p className="flex items-center gap-4 text-[1.0625rem] text-green-700">
                {hero.trust}
                <span aria-hidden className="hidden h-px w-12 bg-green-700/60 sm:block" />
              </p>
              <div className="mt-6 grid gap-3 sm:flex sm:flex-wrap">
                <ButtonLink href="/contact#enquiry" size="lg">
                  Book a home visit
                </ButtonLink>
                <ButtonLink href="#services" size="lg" variant="soft">
                  Our services
                </ButtonLink>
              </div>
            </div>
            <ul className="mt-8 flex max-w-[32rem] flex-wrap justify-start gap-2 sm:mt-10 sm:gap-2.5 lg:mt-0 lg:justify-end">
              {hero.chips.map((c) => (
                <li key={c} className="rounded-full bg-surface/85 px-4 py-2 text-[0.95rem] shadow-[inset_0_0_0_1px_var(--color-line)] sm:px-6 sm:py-3 sm:text-[1.0625rem] backdrop-blur">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
