/**
 * Body Atlas content: each body system, and how Shri Health keeps an eye on it.
 * Tests come from the plan lab panels (content/plans.ts) and the visit schedule
 * (content/care.ts). Plain language; never diagnostic.
 *
 * `focus` is the point the camera looks at, in metres on the 1.75 m figure
 * (feet at y = 0, facing +z). `distance` is how far the camera sits from it.
 */
export type AtlasSystem = {
  id: string;
  name: string;
  /** One line a child could understand. */
  oneLiner: string;
  checks: { what: string; when: string }[];
  whyItMatters: string;
  focus: [number, number, number];
  distance: number;
};

export const atlasSystems: AtlasSystem[] = [
  {
    id: "heart",
    name: "Heart and blood pressure",
    oneLiner: "Your heart pumps about a lakh times a day. We make sure it isn’t straining.",
    checks: [
      { what: "Blood pressure and pulse", when: "Every nurse visit" },
      { what: "Heart rate, day and night", when: "Always, from your band" },
      { what: "Cholesterol (lipid profile) and HS-CRP", when: "With your lab screening" },
      { what: "ECG, treadmill test and echo", when: "Executive check-up plans" },
    ],
    whyItMatters: "Rising blood pressure and cholesterol rarely cause symptoms. Caught early, food, movement and the right medicine keep them in range.",
    focus: [0.03, 1.3, 0.04],
    distance: 0.85,
  },
  {
    id: "sugar",
    name: "Blood sugar",
    oneLiner: "Sugar gives you energy. Too much, for too long, quietly harms the body.",
    checks: [
      { what: "Blood sugar reading", when: "Nurse visits, as your doctor advises" },
      { what: "Fasting sugar and HbA1c (3-month average)", when: "With your lab screening" },
      { what: "Sugar after meals", when: "Executive check-up plans" },
    ],
    whyItMatters: "HbA1c shows the trend, not just one day. Comparing it visit to visit tells your doctor whether the plan is working.",
    focus: [-0.03, 1.1, 0.05],
    distance: 0.85,
  },
  {
    id: "kidneys",
    name: "Kidneys",
    oneLiner: "Two small filters that clean your blood all day long.",
    checks: [
      { what: "Urea and creatinine", when: "With your lab screening" },
      { what: "Kidney function test (extended)", when: "Advanced, exclusive and enhanced panels" },
      { what: "Urine routine", when: "With your lab screening" },
    ],
    whyItMatters: "Kidneys can lose a lot of function before you feel anything. Blood pressure and sugar control protect them.",
    focus: [0, 1.06, -0.04],
    distance: 0.9,
  },
  {
    id: "liver",
    name: "Liver",
    oneLiner: "Your body’s kitchen and cleaner, working away under your right ribs.",
    checks: [
      { what: "Bilirubin, SGOT and SGPT", when: "With your lab screening" },
      { what: "Liver function test (extended)", when: "Most plans" },
      { what: "Ultrasound of the abdomen", when: "Executive check-up plans" },
    ],
    whyItMatters: "Fatty liver is common and silent. Diet and activity changes, started early, can reverse it.",
    focus: [-0.07, 1.17, 0.04],
    distance: 0.85,
  },
  {
    id: "thyroid",
    name: "Thyroid",
    oneLiner: "A small gland in your neck that sets how fast your body runs.",
    checks: [
      { what: "TSH", when: "With your lab screening" },
      { what: "Full thyroid profile", when: "Advanced and exclusive panels" },
    ],
    whyItMatters: "Tiredness, weight change and feeling cold are easy to blame on age. A simple test can tell the difference.",
    focus: [0, 1.5, 0.03],
    distance: 0.65,
  },
  {
    id: "lungs",
    name: "Lungs and breathing",
    oneLiner: "Every breath brings in oxygen. In Delhi’s air, lungs need extra care.",
    checks: [
      { what: "Oxygen level (SpO2)", when: "Every nurse visit" },
      { what: "Pollution-related tests", when: "Every 6 months on most plans" },
      { what: "Chest X-ray and lung function test", when: "Executive check-up plans" },
    ],
    whyItMatters: "Breathlessness creeps in slowly. Regular oxygen readings show a change long before it becomes serious.",
    focus: [0, 1.33, 0.02],
    distance: 0.95,
  },
  {
    id: "brain",
    name: "Brain, sleep and mood",
    oneLiner: "Good sleep and a calm mind matter as much as any blood test.",
    checks: [
      { what: "Wellbeing questions", when: "Every nurse visit" },
      { what: "Sleep, every night", when: "Always, from your band" },
      { what: "Talk with a psychologist", when: "Monthly, on most plans" },
      { what: "Vitamin B12", when: "Advanced and exclusive panels" },
    ],
    whyItMatters: "Loneliness and poor sleep affect the heart and memory. We ask, we listen, and we help.",
    focus: [0, 1.64, 0],
    distance: 0.7,
  },
  {
    id: "bones",
    name: "Bones and joints",
    oneLiner: "Strong bones keep you steady on your feet.",
    checks: [
      { what: "Vitamin D", when: "Advanced and exclusive panels" },
      { what: "Knee X-ray", when: "Executive check-up plans" },
      { what: "Bone and joint review", when: "Yearly, on 360° check-up plans" },
      { what: "Strength and balance routine", when: "Physical trainer, monthly on most plans" },
    ],
    whyItMatters: "Low vitamin D and weak muscles make falls more likely. Both are easy to check and to improve.",
    focus: [0, 0.5, 0.02],
    distance: 1.25,
  },
  {
    id: "blood",
    name: "Blood",
    oneLiner: "Your blood carries everything. One sample tells us a lot.",
    checks: [
      { what: "Complete blood count (CBC) and ESR", when: "With your lab screening" },
      { what: "Iron profile", when: "Exclusive panel" },
      { what: "Inflammation marker (HS-CRP)", when: "Advanced and exclusive panels" },
    ],
    whyItMatters: "Anaemia and hidden inflammation explain a lot of tiredness. They are simple to find and often simple to treat.",
    focus: [0, 1.0, 0],
    distance: 2.3,
  },
];
