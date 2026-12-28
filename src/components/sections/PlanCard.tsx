import { formatRupees, labPanels, periodLabel, type Plan } from "@/content/plans";
import { ButtonLink } from "@/components/ui/Button";
import { SpotlightCard } from "@/components/motion/Interactive";
import { cn } from "@/lib/cn";

/** One plan, with a soft spotlight that follows the cursor. The recommended plan is drawn dark. */
export function PlanCard({ plan, detailed }: { plan: Plan; detailed?: boolean }) {
  const dark = plan.highlighted;
  return (
    <SpotlightCard className={cn("h-full rounded-lg", dark ? "bg-green-800 text-white shadow-panel" : "bg-surface ring-1 ring-line")}>
      <article id={plan.id} className="relative flex h-full scroll-mt-28 flex-col p-8 lg:p-9">
        <div className="flex items-center justify-between gap-4">
          <h3 className="type-h3">{plan.name}</h3>
          {dark && <span className="rounded-full bg-gold-500 px-3 py-1 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-green-900">Most chosen</span>}
        </div>
        <p className="mt-8 font-display text-[3.25rem] font-medium leading-none tracking-[-0.04em]" data-price={plan.price}>
          {formatRupees(plan.price)}
        </p>
        <p className={cn("mt-2", dark ? "text-white/65" : "text-ink-muted")}>{periodLabel[plan.period]}</p>
        <p className={cn("mt-6", dark ? "text-white/80" : "text-ink-soft")}>{plan.summary}</p>

        {detailed && (
          <ul className={cn("mt-6 space-y-2.5 border-t pt-6", dark ? "border-white/15" : "border-line")}>
            {plan.extras.map((x) => (
              <li key={x} className="flex gap-3">
                <span aria-hidden className={cn("mt-[0.7em] size-1.5 shrink-0 rounded-full", dark ? "bg-gold-300" : "bg-green-600")} />
                <span>{x}</span>
              </li>
            ))}
            <li className="flex gap-3">
              <span aria-hidden className={cn("mt-[0.7em] size-1.5 shrink-0 rounded-full", dark ? "bg-gold-300" : "bg-green-600")} />
              <a href={`#lab-${plan.screening}`} className={dark ? "underline underline-offset-4" : "link"}>
                {plan.screeningLabel ?? labPanels[plan.screening].name}
              </a>
            </li>
          </ul>
        )}

        <div className="mt-auto pt-8">
          <ButtonLink href="/contact#enquiry" variant={dark ? "soft" : "white"} className="w-full">
            Ask about {plan.name}
          </ButtonLink>
        </div>
      </article>
    </SpotlightCard>
  );
}
