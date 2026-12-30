import { model, problem } from "@/content/hmaas";
import { RevealGroup } from "@/components/motion/RevealGroup";
import { Section, SectionHeading } from "@/components/ui/Section";

/** The problem: heading on the left, the six reasons as a numbered two-column grid on the right. */
export function Problem() {
  return (
    <Section labelledBy="problem-heading">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div>
          <SectionHeading id="problem-heading" eyebrow={problem.eyebrow} title={problem.title} intro={problem.intro} />
          <p className="mt-6 border-l-2 border-green-600 pl-4 text-[15px] leading-relaxed text-ink-soft">{problem.result}</p>
        </div>
        <ol className="grid gap-x-8 sm:grid-cols-2">
          {problem.items.map((p, i) => (
            <li key={p.title} className="flex gap-3 border-t border-line py-6">
              <span className="font-display text-sm text-green-700">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="type-h3 text-lg">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{p.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

/** The solution: six numbered cards that rise in on scroll and lift on hover. */
export function Solution() {
  return (
    <Section tone="ivory" labelledBy="model-heading">
      <SectionHeading id="model-heading" eyebrow="The solution" title={model.title} intro={model.intro} />
      <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {model.pillars.map((p, i) => (
          <li key={p.title} data-card>
            <div className="card-live group/card h-full rounded-2xl border border-line bg-surface p-6">
              <span className="flex items-center gap-3 font-display text-sm text-green-700">
                {String(i + 1).padStart(2, "0")}
                <span aria-hidden className="h-px w-6 bg-green-600/40 transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover/card:w-14 group-hover/card:bg-green-700" />
              </span>
              <h3 className="type-h3 mt-3">{p.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{p.body}</p>
            </div>
          </li>
        ))}
      </RevealGroup>
    </Section>
  );
}
