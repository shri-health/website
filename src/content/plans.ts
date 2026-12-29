/**
 * Membership plans. Source: Shri Healthcare HMaaS package comparison table.
 * Prices are in rupees. Change prices here only; the plans page, the home
 * page preview and the structured data (JSON-LD offers) all read this file.
 */

export type BillingPeriod = "month" | "quarter" | "half-year" | "year";

export type Plan = {
  id: string;
  name: string;
  price: number;
  period: BillingPeriod;
  summary: string;
  /** Things every plan in the group shares are listed once in `PlanGroup.shared`. */
  extras: string[];
  /** The plan's lab panel. Shown once on the card, as a link to the test list; not repeated in `extras`. */
  screening: LabPanelId;
  /** Card wording for the panel when it says more than the panel's name. */
  screeningLabel?: string;
  highlighted?: boolean;
};

export type PlanGroup = {
  id: "long-term" | "quarterly";
  /** Label on the plan switcher. */
  tab: string;
  title: string;
  intro: string;
  shared: string[];
  plans: Plan[];
};

export const periodLabel: Record<BillingPeriod, string> = {
  month: "per month",
  quarter: "every 3 months",
  "half-year": "every 6 months",
  year: "per year",
};

const coreShared = [
  "Dedicated Health Manager, 24/7 coordination",
  "3 nurse visits at home every month",
  "Medication review every 10 days",
  "Medical and family history",
  "Weekly and monthly health trajectory",
];

export const planGroups: PlanGroup[] = [
  {
    id: "long-term",
    tab: "Long-term",
    title: "Monthly, six-monthly and yearly memberships",
    intro: "For continuity of care and long-term health management.",
    shared: coreShared,
    plans: [
      {
        id: "general-care",
        name: "General Care",
        price: 5000,
        period: "month",
        summary: "A foundational pack: a dedicated Health Manager, scheduled nursing visits, a monthly physician consultation and general screening.",
        extras: ["1 General Physician consultation a month"],
        screening: "general",
      },
      {
        id: "total-care",
        name: "Total Care",
        price: 40000,
        period: "half-year",
        summary: "An enhanced six-month membership with specialist access, exclusive screening and support across nutrition, fitness and mental wellbeing.",
        extras: ["6 General Physician consultations", "2 specialist consultations", "3 nutritionist sessions", "Physical trainer and psychologist monthly", "Pollution tests as specified"],
        screening: "exclusive",
        screeningLabel: "General and exclusive Path-Lab screening",
        highlighted: true,
      },
      {
        id: "complete-care",
        name: "Complete Care",
        price: 70000,
        period: "year",
        summary: "Year-round coordination, regular consultations, enhanced screening, specialist assessments and the annual comprehensive check-up.",
        extras: ["12 General Physician consultations", "4 specialist consultations", "Nutritionist, trainer and psychologist monthly", "360° body check-up as specified"],
        screening: "executive",
        screeningLabel: "Executive and enhanced screening",
      },
    ],
  },
  {
    id: "quarterly",
    tab: "Quarterly",
    title: "Quarterly memberships",
    intro: "Structured healthcare management with periodic medical support, three months at a time.",
    shared: [...coreShared, "3 General Physician consultations", "1 specialist consultation"],
    plans: [
      {
        id: "silver-care",
        name: "Silver Care",
        price: 15000,
        period: "quarter",
        summary: "Essential management with scheduled nursing support, doctor consultations and advanced diagnostic screening.",
        extras: ["3 GP consultations and 1 specialist"],
        screening: "advanced",
      },
      {
        id: "gold-care",
        name: "Gold Care",
        price: 25000,
        period: "quarter",
        summary: "Enhanced management with nutritional, physical fitness and psychological support, plus exclusive diagnostic screening.",
        extras: ["1 nutritionist session", "Physical trainer and psychologist monthly", "Pollution tests as specified"],
        screening: "exclusive",
        highlighted: true,
      },
      {
        id: "platinum-care",
        name: "Platinum Care",
        price: 30000,
        period: "quarter",
        summary: "A comprehensive pack with executive health-check screening, more professional consultations and a 360° specialist assessment.",
        extras: ["Nutritionist, trainer and psychologist monthly", "360° body check-up as specified"],
        screening: "executive",
      },
    ],
  },
];

/** The document's side-by-side comparison, one table per group. "—" means not included. */
export const comparison: Record<PlanGroup["id"], { plans: string[]; rows: [string, string, string, string][] }> = {
  quarterly: {
    plans: ["Silver Care", "Gold Care", "Platinum Care"],
    rows: [
      ["Membership fee", "₹15,000", "₹25,000", "₹30,000"],
      ["Duration", "3 months", "3 months", "3 months"],
      ["Dedicated Health Manager", "24/7", "24/7", "24/7"],
      ["Nurse visits", "3 a month", "3 a month", "3 a month"],
      ["General Medicine consultations", "3", "3", "3"],
      ["Specialist consultation", "1", "1", "1"],
      ["Medication review", "Every 10 days", "Every 10 days", "Every 10 days"],
      ["Path-Lab screening", "Advanced", "Exclusive", "Executive"],
      ["Nutritionist", "—", "1", "Monthly"],
      ["Physical trainer", "—", "Monthly", "Monthly"],
      ["Psychologist", "—", "Monthly", "Monthly"],
      ["Pollution tests", "—", "As specified", "As clinically indicated"],
      ["360° body check-up", "—", "—", "As specified"],
      ["Health band", "Charged separately", "Charged separately", "Charged separately"],
    ],
  },
  "long-term": {
    plans: ["General Care", "Total Care", "Complete Care"],
    rows: [
      ["Membership fee", "₹5,000 a month", "₹40,000", "₹70,000"],
      ["Duration", "Monthly billing", "6 months", "12 months"],
      ["Dedicated Health Manager", "24/7", "24/7", "24/7"],
      ["Nurse visits", "3 a month", "3 a month", "3 a month"],
      ["General Medicine consultations", "1 a month", "6", "12"],
      ["Specialist consultations", "Charged separately", "2", "4"],
      ["Medication review", "Every 10 days", "Every 10 days", "Every 10 days"],
      ["Path-Lab screening", "General", "General + Exclusive", "Executive + Enhanced"],
      ["Nutritionist", "—", "3", "Monthly"],
      ["Physical trainer", "—", "Monthly", "Monthly"],
      ["Psychologist", "—", "Monthly", "Monthly"],
      ["Pollution tests", "—", "As specified", "As clinically indicated"],
      ["360° body check-up", "—", "—", "As specified"],
      ["Health band", "Charged separately", "Charged separately", "Charged separately"],
    ],
  },
};

export const allPlans = planGroups.flatMap((g) => g.plans);
export const lowestPlan = allPlans.reduce((a, b) => (a.price <= b.price ? a : b));

export function formatRupees(amount: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);
}

/* ---------------------------------------------------------------- Lab panels */

export type LabPanelId = "general" | "advanced" | "exclusive" | "enhanced" | "executive";

export type LabPanel = { id: LabPanelId; name: string; groups: { title?: string; tests: string[] }[] };

export const labPanels: Record<LabPanelId, LabPanel> = {
  general: {
    id: "general",
    name: "General lab screening",
    groups: [
      {
        tests: [
          "Complete blood count (CBC)",
          "Thyroid (TSH)",
          "Urea and creatinine",
          "Urine routine",
          "Blood sugar (random or fasting)",
          "Liver tests: bilirubin, SGOT, SGPT",
          "Total cholesterol and triglycerides",
        ],
      },
    ],
  },
  advanced: {
    id: "advanced",
    name: "Advanced lab screening",
    groups: [
      {
        tests: [
          "CBC and ESR",
          "Kidney function (extended)",
          "Liver function (extended)",
          "Fasting glucose",
          "HbA1c (3-month sugar)",
          "PSA, where appropriate",
          "Lipid profile",
          "Vitamin B12",
          "Vitamin D",
          "Thyroid profile",
          "Urine routine",
          "HS-CRP (inflammation)",
        ],
      },
    ],
  },
  exclusive: {
    id: "exclusive",
    name: "Exclusive lab screening",
    groups: [
      {
        tests: [
          "CBC and ESR",
          "Kidney function (extended)",
          "Liver function (extended)",
          "Fasting glucose",
          "HbA1c (3-month sugar)",
          "PSA, where appropriate",
          "Lipid profile",
          "Vitamin B12",
          "Vitamin D",
          "Thyroid profile",
          "Urine routine",
          "HS-CRP (inflammation)",
          "Iron profile",
          "Total IgE (allergy)",
        ],
      },
    ],
  },
  enhanced: {
    id: "enhanced",
    name: "Enhanced lab screening",
    groups: [
      {
        tests: [
          "CBC",
          "HbA1c (3-month sugar)",
          "Kidney function (extended)",
          "Liver function (extended)",
          "Thyroid (TSH)",
          "Fasting sugar",
          "Lipid profile",
          "Urine routine",
        ],
      },
    ],
  },
  executive: {
    id: "executive",
    name: "Executive health check-up",
    groups: [
      {
        title: "Blood and urine",
        tests: [
          "CBC and ESR",
          "Thyroid (TSH)",
          "Urine routine",
          "Stool occult blood",
          "Lipid profile",
          "HS-CRP",
          "HbA1c",
          "Blood sugar, fasting and after meals",
          "Pap smear, where indicated",
          "PSA, where indicated",
          "Kidney function",
          "Liver function (extended)",
        ],
      },
      { title: "Imaging", tests: ["Chest X-ray", "Knee X-ray", "Ultrasound, whole abdomen"] },
      {
        title: "Heart and lungs",
        tests: ["ECG", "Treadmill stress test (TMT)", "Echocardiogram", "Lung function test"],
      },
    ],
  },
};

/** Things not included in any plan. Shown in full on the plans page. */
export const exclusions = [
  "Preventive cancer screening and associated investigations",
  "Emergency care, ambulance, hospital admission, ICU and inpatient treatment",
  "Surgery, procedures, chemotherapy, dialysis and rehabilitation",
  "CT, MRI, PET scans, endoscopy, colonoscopy and other tests outside your care plan, unless agreed in writing",
  "Medicines, supplements, medical devices and consumables",
  "Home nursing or attendant care beyond the 3 scheduled nurse visits each month",
  "Extra doctor or specialist consultations beyond those in your plan",
  "Specialist treatment such as dental, eye, physiotherapy or psychiatric care beyond your plan",
  "Genetic tests, tumour markers, whole-body scans and tests without a medical reason",
  "Travel, transport, accommodation and out-of-area charges",
  "Replacing a lost, stolen or damaged band, unless covered by warranty",
];
