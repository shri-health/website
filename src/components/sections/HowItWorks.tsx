import { stages } from "@/content/hmaas";
import { BodyScan } from "@/components/body-scan/BodyScan";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

/**
 * How it works: a centred heading, then the steps and the scan report balanced
 * either side of the scanning body, sized to fit one screen. `detailed` adds
 * what each step covers underneath, as open columns.
 */
export function HowItWorks({ detailed }: { detailed?: boolean }) {
  return (
    <Section id="how-it-works" labelledBy="how-heading" className="lg:py-14">
      <div className="mx-auto max-w-2xl text-center">
        <p className="eyebrow">How it works</p>
        <h2 id="how-heading" className="type-h2 mt-3">
          Three steps to a managed year.
        </h2>
        <p className="mt-4 text-center leading-relaxed text-ink-soft">Every member begins the same way: understand the history, measure the baseline, then build the plan.</p>
      </div>

      <BodyScan
        className="mt-10 lg:h-[min(32rem,calc(100svh-19rem))]"
        left={
          <div>
            <ol className="border-b border-line">
              {stages.map((s, i) => (
                <li key={s.title} className="flex gap-4 border-t border-line py-4">
                  <span className="pt-0.5 text-sm text-green-700">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="type-h3">{s.title}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{s.short}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="#enquiry" size="lg">
                Request a callback
              </ButtonLink>
              {!detailed && (
                <ButtonLink href="/how-it-works" size="lg" variant="outline">
                  Learn more
                </ButtonLink>
              )}
            </div>
          </div>
        }
      />

      {detailed && (
        <div className="mt-16 grid gap-10 border-t border-line pt-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-line">
          {stages.map((s, i) => (
            <div key={s.title} className="md:px-8 md:first:pl-0 md:last:pr-0">
              <p className="text-sm text-green-700">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="type-h3 mt-2">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{s.body}</p>
              <ul className="mt-4 space-y-1.5">
                {s.points.map((pt) => (
                  <li key={pt} className="flex gap-2 text-sm text-ink-soft">
                    <span aria-hidden className="mt-[0.55em] size-1 shrink-0 rounded-full bg-green-600" />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </Section>
  );
}
