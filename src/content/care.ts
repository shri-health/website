/**
 * Care content. Source: Shri Healthcare HMaaS service schedule and team list.
 */

export type CareRhythm = {
  id: string;
  label: string;
  /** How many times a year. `null` means continuous. */
  perYear: number | null;
  /** Plain-language frequency, shown next to the label. */
  cadence: string;
  detail: string;
  /** What the member receives. */
  outcome: string;
};

/** Ordered from most to least frequent. Drives the "year at a glance" chart. */
export const careRhythm: CareRhythm[] = [
  {
    id: "watch",
    label: "Health band",
    perYear: null,
    cadence: "All the time",
    detail: "Heart rate, sleep and activity recorded in the background.",
    outcome: "A live health record",
  },
  {
    id: "checkin",
    label: "Check-in with your Health Manager",
    perYear: 52,
    cadence: "Every week",
    detail: "A short call or app check-in, and a look at the week’s numbers.",
    outcome: "Weekly summary",
  },
  {
    id: "nurse",
    label: "Nurse visit at home",
    perYear: 36,
    cadence: "Every 10 days",
    detail: "Vitals, medicines, sleep, diet and any new worries. Samples when needed.",
    outcome: "10-day action plan",
  },
  {
    id: "doctor",
    label: "Doctor consultation",
    perYear: 12,
    cadence: "Every month",
    detail: "Doctor, Health Manager and nutritionist review the month together.",
    outcome: "Monthly health report",
  },
  {
    id: "review",
    label: "Clinical review",
    perYear: 4,
    cadence: "Every 3 months",
    detail: "Results compared with where you started; tests arranged if advised.",
    outcome: "90-day review",
  },
  {
    id: "screening",
    label: "Preventive screening",
    perYear: 2,
    cadence: "Every 6 months",
    detail: "Tests that look for trouble early, including pollution-related checks.",
    outcome: "Detailed health update",
  },
  {
    id: "annual",
    label: "Full hospital check-up",
    perYear: 1,
    cadence: "Once a year",
    detail: "Body, heart, eyes, teeth, bones and breathing, all booked for you.",
    outcome: "Annual health report",
  },
];

export type Role = { role: string; detail: string };

export const healthManager = {
  role: "Your Health Manager",
  detail:
    "One named person who knows your history, your medicines and your family. They answer at any hour, book the doctor, chase the lab, and call you when the numbers move.",
};

export const careTeam: Role[] = [
  { role: "Nurses", detail: "Visit every 10 days. Check vitals, review medicines, take samples." },
  { role: "Doctors and specialists", detail: "Read every report, consult monthly, refer you when needed." },
  { role: "Nutritionists", detail: "Plan meals around your health and the food you already cook." },
  { role: "Physical trainers", detail: "Safe, gentle routines for strength, balance and stiff joints." },
  { role: "Psychologists", detail: "Someone to talk to about loneliness, worry, sleep or low mood." },
  { role: "Chief Medical Officer", detail: "Sets the clinical standards every one of us works to." },
];

/** Watches the app connects to. Source: app scope in the project quotation. */
export const supportedWatches = ["Apple Watch", "Fitbit", "Samsung", "Noise", "boAt"];
