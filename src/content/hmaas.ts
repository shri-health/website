/**
 * Site copy, from the Shri Healthcare HMaaS document (vision, problem,
 * solution, process, assessment schedule, core features, team) and the
 * revamp reference. Nothing here should promise more than the document does.
 */

export const promise = "We don’t just give you a health report. We stay with you throughout the year.";

export const hero = {
  eyebrow: "Health Management as a Service",
  title: promise,
  body: "A yearly membership for individuals and families. A dedicated team keeps your full health record, tracks your vitals through wearables and scheduled assessments, and coordinates the doctors, laboratories and hospitals you need.",
  facts: [
    { label: "Membership", value: "From ₹5,000 a month" },
    { label: "Monitoring", value: "Vitals, every day" },
    { label: "Coordination", value: "24/7 with your team" },
  ],
};

export const problem = {
  eyebrow: "The problem",
  title: "Healthcare usually starts only when something goes wrong.",
  intro: "Preventive care is overlooked, routine assessments are postponed, and important indicators stay unmonitored until they become something serious.",
  result: "The result is avoidable complications, expensive treatment and a family left coordinating doctors, labs and reports on their own.",
  items: [
    { title: "No consistent health management", body: "Too little time, resources or professional help to keep up regular assessments, read reports and follow medical advice." },
    { title: "A growing healthcare burden", body: "Postponed assessments turn into avoidable complications, expensive treatment and financial strain on families." },
    { title: "The senior citizen gap", body: "After 60, age-related concerns, limited mobility and hard-to-manage appointments leave many without day-to-day support." },
    { title: "Demanding professional lives", body: "Lawyers, doctors, founders, business owners and public officials run schedules with no room left for their own health." },
    { title: "Uncoordinated maternal care", body: "Expectant mothers need steady guidance, nutrition monitoring and scheduled consultations, rarely in one coordinated thread." },
    { title: "A fragmented experience", body: "Doctors, labs, hospitals, prescriptions and reports sit in separate places, with no central record and nobody coordinating the whole." },
  ],
};

/** The six parameters of the model, drawn around the member as a circle of care. */
export const model = {
  eyebrow: "The model",
  title: "Health management as a service, not an appointment.",
  intro: "One organised membership that brings preventive assessment, health monitoring, medical coordination and personalised wellness under a single team, for the whole year.",
  pillars: [
    { title: "Health profiling", body: "A medically reviewed baseline: history, family history, past investigations, conditions and current medication." },
    { title: "Continuous tracking", body: "Wearable data and periodic collection, reviewed as weekly, monthly, quarterly and yearly trajectories." },
    { title: "Dedicated professionals", body: "Physicians, specialists, nurses, dietitians, psychologists and trainers, as per your pack." },
    { title: "Goals and follow-ups", body: "Nutrition, activity and lifestyle goals, reviewed and revised with you through the year." },
    { title: "Preventive assessment", body: "Periodic lab work, comprehensive check-ups and clinically appropriate screening, planned in advance." },
    { title: "Hospital access", body: "Coordination with established hospitals, diagnostic laboratories and specialist facilities whenever needed." },
  ],
};

/** The three stages every member goes through. A real sequence, so it is numbered. */
export const stages = [
  {
    title: "Onboarding",
    short: "We build your health profile with you.",
    body: "Every member starts with a structured onboarding, so the team understands the whole picture before anything else happens.",
    points: [
      "Personal and demographic details",
      "Medical and family medical history",
      "Existing conditions and concerns",
      "Current medication and treatment history",
      "Previous reports and investigations",
      "Lifestyle, diet and physical activity",
      "Informed consent for your health information",
    ],
  },
  {
    title: "Baseline assessment",
    short: "A first clinical picture to measure against.",
    body: "An initial assessment records your baseline. Every later reading is compared with it, so trends are visible early.",
    points: ["Blood pressure", "Heart rate and pulse", "Oxygen saturation (SpO₂)", "Height, weight and BMI", "Relevant laboratory investigations", "Other appropriate physical assessments"],
  },
  {
    title: "Personalised management",
    short: "A clinically guided plan, reviewed as you go.",
    body: "Your plan is built from the baseline, your history and your needs, then reviewed and updated with your health trajectory.",
    points: [
      "Preventive-health recommendations",
      "Periodic medical assessments",
      "Nutrition planning and dietary guidance",
      "Physical activity and fitness goals",
      "Medication review and follow-ups",
      "Monitoring of existing conditions",
      "Scheduled consultations and investigations",
    ],
  },
];

/**
 * The assessment rhythm. `marks` is how many times it happens in a year,
 * which the page draws as a row of ticks (daily is a solid line).
 */
export const year = {
  eyebrow: "The year",
  title: "Something happens every single day.",
  intro: "This is what a one-off check-up cannot give you: a schedule that keeps going after the report is printed. Each review is recorded against your baseline, so the next one starts with context.",
  rows: [
    { when: "Daily", marks: 365, title: "Vitals in the background", points: ["Steps, heart rate, activity, stress, sleep and blood oxygen", "Daily monitoring for abnormalities"] },
    { when: "Weekly", marks: 52, title: "A check-in on the app", points: ["Wearable data and sleep-quality review", "Activity updates and progress on your goals"] },
    { when: "Every 10 days", marks: 36, title: "Nurse at home", points: ["Vitals recorded, complaints reviewed, medication checked", "Mental wellbeing questionnaire, concerns escalated"] },
    { when: "Monthly", marks: 12, title: "Physician review", points: ["Trend analysis and General Physician consultation", "Nutrition, activity and lifestyle review"] },
    { when: "Quarterly", marks: 4, title: "Trajectory review", points: ["Comparison with earlier reports, and counselling", "Goals and follow-ups revised"] },
    { when: "Six-monthly", marks: 2, title: "Screening checkpoint", points: ["Path-Lab investigations and pollution-related screening", "Updated preventive assessment"] },
    { when: "Yearly", marks: 1, title: "The full picture", points: ["Dental, orthopaedic, eye, gynaecology and respiratory reviews", "A consolidated Annual Health and Wellness Report"] },
  ],
  note: "Assessment frequency and inclusions follow your pack and the final membership schedule.",
};

export const features = {
  eyebrow: "What is inside",
  title: "One membership, one team, one record.",
  intro: "The person who knows your file, the nurse at your door, the doctors on call and the data that keeps it current, all working together.",
  groups: [
    { title: "People", items: ["Dedicated Personal Health Manager", "Scheduled nurse visits every month", "General Physician consultation", "Specialised doctor consultations", "24/7 coordination and hospital assistance"] },
    { title: "Assessments", items: ["Periodic and comprehensive assessments", "Annual hospital-based health check-up", "Scheduled clinical investigations", "Comprehensive preventive-health assessment", "Clinically guided health evaluations"] },
    { title: "Data", items: ["Wearable health-device integration", "Weekly health check-ins", "Continuous collection and review of health data", "Centralised, longitudinal health records", "AI-enabled analysis and reporting"] },
  ],
};

export const team = {
  eyebrow: "The team",
  title: "People you can name, not a call centre.",
  intro: "A multidisciplinary group sits around your file: clinical leadership, physicians, specialists, nursing, nutrition, mental wellbeing and fitness.",
  roles: [
    { title: "Health Managers", body: "Your primary point of contact: records, scheduling, follow-ups and access to services.", lead: true },
    { title: "Chief Medical Officer", body: "Clinical leadership, medical protocols and supervision of the clinical framework." },
    { title: "General Physicians", body: "Consultations, clinical evaluation and appropriate medical recommendations." },
    { title: "Specialist Doctors", body: "Specialist opinions and assessments across disciplines." },
    { title: "Nurses", body: "Scheduled home visits, vitals, permitted basic assessments and escalation to the medical team." },
    { title: "Dietitians and Nutritionists", body: "Nutritional assessment, dietary guidance and personalised plans." },
    { title: "Psychologists", body: "Mental wellbeing assessments and professional psychological guidance." },
    { title: "Trainers and Physiologists", body: "Fitness, exercise planning and lifestyle improvement." },
    { title: "Wearable and Data Team", body: "Device integration, health-data management, reporting and tracking." },
  ],
};

export const hospitals = {
  eyebrow: "Partner hospitals",
  title: "Hospital care, at the hospital you choose.",
  intro: "A membership should not decide where you are treated. We work with a network of established hospitals and diagnostic facilities, and the choice of where you go stays with you.",
  points: [
    { title: "Choose your hospital", body: "You are not tied to one facility. Pick the hospital you trust, and your Health Manager coordinates with it on your behalf." },
    { title: "Full hospital infrastructure", body: "Beds, diagnostics, imaging, operation theatres, critical care and specialist departments through the facility itself." },
    { title: "Priority services", body: "Members are flagged at partner facilities, so appointments, admissions and reports are arranged ahead of routine queues." },
  ],
  contact: {
    title: "One call, and the hospital side is handled.",
    body: "Your Health Manager works with the facility for you: the appointment, the paperwork, the investigations and the follow-up. You deal with one person, not five departments.",
    steps: ["Appointments and specialist referrals", "Admission and discharge coordination", "Reports collected into one health record", "Follow-up after treatment"],
  },
  note: "Infrastructure and priority access are provided through partner facilities and arranged by your Health Manager. Emergency, inpatient and procedure charges fall outside the membership fee.",
};

export const clarification =
  "Shri Healthcare is a healthcare management, monitoring and coordination service. It does not replace a hospital, diagnostic laboratory, emergency facility or treating practitioner. Wearable data and AI-enabled reports support review and follow-up; they are not a diagnosis or treatment recommendation. All clinical decisions remain with qualified, registered professionals. In an emergency, contact emergency services or the nearest appropriate facility.";

/** Closing call to action, shown at the foot of every page with the callback form. */
export const cta = {
  eyebrow: "Start here",
  title: "Tell us about the person we would be looking after.",
  body: "Memberships are for individuals and families, whether you are managing a parent’s care, your own preventive check-ups or a long-term condition.",
  steps: ["Tell us who the membership is for and what concerns you.", "A Health Manager calls you to understand the history.", "You pick a pack, and onboarding begins."],
};

/**
 * The body scan: what the scanner "reads" as it passes each part of the body,
 * from the document's assessments and Path-Lab panels. `y` is the height on the
 * 1.75 m figure (metres) where the scan line meets it; the scan runs top to bottom.
 */
export const scanStops = [
  { id: "brain", y: 1.62, name: "Brain and wellbeing", reading: "Mental wellbeing questionnaire", cadence: "Every nurse visit" },
  { id: "thyroid", y: 1.49, name: "Thyroid", reading: "TSH and thyroid profile", cadence: "With Path-Lab screening" },
  { id: "lungs", y: 1.34, name: "Lungs", reading: "SpO₂, pulmonary function test", cadence: "Daily from the band, yearly in full" },
  { id: "heart", y: 1.26, name: "Heart", reading: "BP, pulse, ECG and lipid profile", cadence: "Every 10 days and yearly" },
  { id: "liver", y: 1.17, name: "Liver", reading: "Extended liver function test", cadence: "With Path-Lab screening" },
  { id: "kidneys", y: 1.06, name: "Kidneys", reading: "Urea, creatinine, extended KFT", cadence: "With Path-Lab screening" },
  { id: "blood", y: 0.95, name: "Blood", reading: "CBC, HbA1c, vitamin B12 and D", cadence: "Quarterly and six-monthly" },
  { id: "bones", y: 0.46, name: "Bones and joints", reading: "Orthopaedic review, knee X-ray", cadence: "Yearly" },
] as const;

export type ScanStopId = (typeof scanStops)[number]["id"];
