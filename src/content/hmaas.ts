/**
 * Core service content, from the Shri Healthcare HMaaS document
 * (vision, problem, solution, process, assessment cadence, service schedule, core features).
 * Plain language for older readers; nothing here should promise more than the document does.
 */

export const vision = {
  title: "Preventive care, not last-minute emergencies.",
  body: [
    "Shri Health looks after your health on a weekly, monthly, quarterly and yearly rhythm: readings at home, lab tests, full-body check-ups, and tests and treatment matched to your condition.",
    "A health band and your Health Manager follow your week-by-week trends and watch for early warning signs, so a doctor can act in time. Behind it is a team of Health Managers, nurses, doctors and nutritionists, with partner hospitals and labs.",
  ],
  quote: "We don’t just give you a health report. We stay with you throughout the year.",
};

export const problems = [
  { title: "No time for health", body: "Busy lives push check-ups aside. Early warning signs are ignored until they become emergencies, and costly hospital bills follow." },
  { title: "Older parents, often alone", body: "After 60, isolation and age-related conditions make it hard to get timely medical attention, especially when children live far away." },
  { title: "Work that never stops", body: "Lawyers, doctors, business owners and civil servants put their health at risk under heavy workloads." },
  { title: "Pregnancy without guidance", body: "Expecting mothers often lack support on diet, exercise and habits, and miss regular doctor visits." },
  { title: "The last-minute rush", body: "Families reach the hospital at the final moment, and struggle to get admission or a doctor’s attention in time." },
];

export const solution = {
  title: "One team. Every vital. All year.",
  points: [
    "A doctor-reviewed health baseline, built from your past and present medical history.",
    "Daily readings from your health band, reviewed weekly, monthly, quarterly and yearly.",
    "Doctors, nurses, dietitians, nutritionists and physical trainers, all year round.",
    "A weekly follow-up on your health goals.",
    "Help getting into good hospitals, diagnostics and specialists when you need them.",
  ],
};

export const process = [
  { title: "Getting to know you", body: "Your medical and family history, lifestyle, medicines and old reports, plus your consent for sharing health data." },
  { title: "Your starting point", body: "First lab tests and a check-up at home: blood pressure, heart rate, oxygen, weight, height, BMI and more." },
  { title: "Your personal plan", body: "A doctor-led plan sets priorities, prevention, nutrition, activity and lifestyle goals, then tracks them all year." },
];

/** Assessment cadence: what is checked at each interval. */
export const cadence = [
  { id: "weekly", tag: "Day 7", label: "Every week", checks: ["Weekly check-in on the app or by phone", "Health band data reviewed", "Physical activity update", "Sleep pattern"] },
  {
    id: "ten",
    tag: "Day 10",
    label: "Every 10 days",
    checks: ["Nurse visit at home", "Vitals and readings", "Any worries noted and passed to your care team", "Medicine review", "Routine check-up", "Wellbeing questions"],
  },
  {
    id: "monthly",
    tag: "Day 30",
    label: "Every month",
    checks: ["Full month of band data and trends", "Routine tests if needed", "Doctor consultation", "Nutrition review and plan", "Activity and lifestyle review", "Mental wellbeing review"],
  },
  { id: "quarterly", tag: "Day 90", label: "Every 3 months", checks: ["Review of the last three months", "Tests your doctor asks for", "Detailed counselling and health assessment", "Nutrition, activity and lifestyle review"] },
  { id: "six", tag: "Day 180", label: "Every 6 months", checks: ["Pollution-related screening", "Confirmatory and regular lab tests"] },
  {
    id: "yearly",
    tag: "Day 365",
    label: "Every year",
    checks: ["Full body check-up", "Dental, eye and bone check-ups", "Breathing tests", "Mental wellbeing", "Nutritionist and physiotherapist consultation", "Annual health report"],
  },
];

/** Service schedule table: what you experience, what the team does, what you receive. */
export const schedule = [
  { when: "Every day", you: "Your band records activity, sleep and heart rate.", team: "Your Health Manager reviews trends and anything unusual. No diagnosis is made from band data alone.", get: "Connected health dashboard" },
  { when: "Every week", you: "A personal check-in.", team: "The week’s trends are reviewed.", get: "Weekly summary" },
  { when: "Every 10 days", you: "Nurse visit: blood pressure and weight as advised; sleep, steps, exercise, diet and any symptoms.", team: "Habits, symptoms, medicines and progress are reviewed.", get: "10-day action plan" },
  { when: "Every month", you: "Doctor consultation, Health Manager review and nutrition review.", team: "Your care plan is measured, coordinated, written up and updated.", get: "Monthly health report" },
  { when: "Every 3 months", you: "Clinical review and the right tests.", team: "Results compared with your starting point; risks and pending screenings reassessed.", get: "90-day health review" },
  { when: "Every 6 months", you: "Preventive screening.", team: "Screening for early signs of future problems.", get: "Detailed health update" },
  { when: "Every year", you: "A full hospital-based assessment.", team: "Tests, consultations and screening coordinated; next year’s plan set.", get: "Annual health and wellness report" },
];

export const features = [
  { title: "Your own Health Manager", body: "One person who knows your history, coordinates your team and follows up on every goal.", size: "lg" },
  { title: "24-hour hospital help", body: "Help finding the right hospital, specialist and admission when it matters most.", size: "md" },
  { title: "3 nurse visits a month", body: "Vitals, medicine review and routine check-ups at your door.", size: "sm" },
  { title: "A doctor every month", body: "Regular reviews that keep your care plan up to date.", size: "sm" },
  { title: "Your health over time", body: "Every reading, report and test in one timeline that shows your trends.", size: "md" },
  { title: "A plan made for you", body: "Tests, nutrition and care matched to your condition, lifestyle and goals.", size: "md" },
] as const;
