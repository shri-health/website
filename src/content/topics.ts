import { allPlans, formatRupees, periodLabel } from "./plans";

/**
 * What the callback section says when someone arrives from a plan card's
 * "Ask about" link (?about=<plan id>#enquiry). Built from content/plans.ts,
 * so a plan's name or price is only ever changed there.
 */

export type EnquiryTopic = {
  /** Small label above the heading. */
  label: string;
  heading: string;
  intro: string;
  /** Pre-filled in the form's message box; the visitor can change it. */
  message: string;
};

export const enquiryTopics: Record<string, EnquiryTopic> = Object.fromEntries(
  allPlans.map((p) => [
    p.id,
    {
      label: `${p.name}, ${formatRupees(p.price)} ${periodLabel[p.period]}`,
      heading: `Ask about ${p.name}`,
      intro: `${p.summary} Leave your number and a Health Manager will call to explain what ${p.name} includes and how onboarding begins.`,
      message: `I would like to know more about ${p.name}.`,
    },
  ]),
);

export function enquiryTopic(id: string | null | undefined): EnquiryTopic | undefined {
  return id && Object.hasOwn(enquiryTopics, id) ? enquiryTopics[id] : undefined;
}
