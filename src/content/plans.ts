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

/** "Health Band (Excluded in Billing)" in the source document.
 *  TODO(client): confirm wording, whether the band is free or charged separately. */
const watchLine = "Health band connected to your care team";

const coreShared = [
  "24-hour dedicated Health Manager",
  "3 nurse visits at home every month",
  "Medicine review every 10 days",
  "Close watch on your main health condition",
  "Weekly and monthly health reports",
  watchLine,
];

export const planGroups: PlanGroup[] = [
  {
    id: "long-term",
    tab: "Long-term",
    title: "Monthly, half-yearly and yearly plans",
    intro: "For steady, year-round care. Longer plans include more doctor and specialist time.",
    shared: coreShared,
    plans: [
      {
        id: "general-care",
        name: "General Care",
        price: 5000,
        period: "month",
        summary: "Home visits, a monthly doctor consultation and routine blood tests.",
        extras: ["1 doctor consultation"],
        screening: "general",
      },
      {
        id: "complete-care",
        name: "Complete Care",
        price: 40000,
        period: "half-year",
        summary: "Adds specialists, nutrition, fitness and emotional wellbeing support.",
        extras: [
          "6 doctor consultations",
          "2 specialist consultations included",
          "Medical and family history review",
          "Nutritionist, physical trainer and psychologist every month",
          "Pollution tests",
        ],
        screening: "exclusive",
        screeningLabel: "Exclusive and general lab screening",
        highlighted: true,
      },
      {
        id: "total-care",
        name: "Total Care",
        price: 70000,
        period: "year",
        summary: "Our most complete year, with an executive check-up and a 360° body check.",
        extras: [
          "12 doctor consultations",
          "4 specialist consultations included",
          "Medical and family history review",
          "Nutritionist, physical trainer and psychologist every month",
          "360° body check-up: bones, eyes, ENT, dental, breathing, gynaecology",
        ],
        screening: "executive",
        screeningLabel: "Executive check-up and enhanced lab screening",
      },
    ],
  },
  {
    id: "quarterly",
    tab: "Quarterly",
    title: "Quarterly plans",
    intro: "Pay every three months. A good way to start and see how it works for you.",
    shared: [...coreShared, "3 doctor consultations", "1 specialist consultation included", "Medical and family history review"],
    plans: [
      {
        id: "silver-care",
        name: "Silver Care",
        price: 15000,
        period: "quarter",
        summary: "Core home care with advanced lab screening.",
        extras: [],
        screening: "advanced",
      },
      {
        id: "gold-care",
        name: "Gold Care",
        price: 25000,
        period: "quarter",
        summary: "Adds nutrition, fitness and emotional wellbeing support.",
        extras: [
          "Nutritionist support",
          "Physical trainer and psychologist every month",
          "Pollution tests",
        ],
        screening: "exclusive",
        highlighted: true,
      },
      {
        id: "platinum-care",
        name: "Platinum Care",
        price: 30000,
        period: "quarter",
        summary: "Everything in Gold with an executive check-up and a 360° body check.",
        extras: [
          "Nutritionist, physical trainer and psychologist every month",
          "360° body check-up: bones, eyes, ENT, dental, breathing, gynaecology",
        ],
        screening: "executive",
      },
    ],
  },
];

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
          "PSA",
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
          "PSA",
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
          "Pap smear (women)",
          "PSA (men)",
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
  "Emergency care, ambulance, hospital admission, ICU and inpatient treatment",
  "Surgery, procedures, chemotherapy, dialysis and rehabilitation",
  "CT, MRI, PET scans, endoscopy, colonoscopy and other tests outside your care plan, unless agreed in writing",
  "Preventive cancer screening tests",
  "Medicines, supplements, medical devices and consumables",
  "Home nursing or attendant care beyond the 3 scheduled nurse visits each month",
  "Extra doctor or specialist consultations beyond those in your plan",
  "Specialist treatment such as dental, eye, physiotherapy or psychiatric care beyond your plan",
  "Genetic tests, tumour markers, whole-body scans and tests without a medical reason",
  "Travel, transport, accommodation and out-of-area charges",
  "Replacing a lost, stolen or damaged band, unless covered by warranty",
];
