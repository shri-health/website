/**
 * "How the band looks after you": a scroll story in five stages.
 * Wrist → what it measures → a change shows in the body → the band signals the
 * app → your Health Manager acts on priority. Readings are examples.
 */

export const vitalsIntro = {
  eyebrow: "The band and the app",
  title: "A band on your wrist. A team behind it.",
};

export type Metric = { label: string; value: string; organ: "heart" | "lungs" | "brain" | "body" };

/** What the band tracks. Exact list depends on the band model. */
export const metrics: Metric[] = [
  { label: "Heart rate", value: "72 bpm", organ: "heart" },
  { label: "Blood oxygen (SpO₂)", value: "98%", organ: "lungs" },
  { label: "Irregular rhythm alerts", value: "None", organ: "heart" },
  { label: "Breathing rate", value: "15 / min", organ: "lungs" },
  { label: "Sleep", value: "7 h 10 m", organ: "brain" },
  { label: "Stress (HRV)", value: "48 ms", organ: "brain" },
  { label: "Skin temperature", value: "36.4 °C", organ: "body" },
  { label: "Steps and activity", value: "4,210", organ: "body" },
];

export type Stage = { id: string; title: string; body: string };

export const stages: Stage[] = [
  {
    id: "wear",
    title: "Worn on the wrist, day and night",
    body: "A light, screenless band. Nothing to press and nothing to charge every day. You just wear it.",
  },
  {
    id: "measure",
    title: "It quietly measures how your body is doing",
    body: "Heart rate, oxygen, breathing, sleep, stress, temperature and activity, every few minutes, compared with your own usual.",
  },
  {
    id: "change",
    title: "When something goes up or down, it notices",
    body: "Say your resting heart rate climbs well above your usual for a few hours. The band picks it up, long before you might feel it.",
  },
  {
    id: "signal",
    title: "The band sends it straight to the Shri Health app",
    body: "You see it, your Health Manager sees it, and with your permission, your family sees it too. Nothing waits for the next visit.",
  },
  {
    id: "act",
    title: "Your Health Manager acts, on priority",
    body: "A call within minutes, a nurse at home the same day if needed, and a doctor reviewing your readings. You can also tap to call them yourself.",
  },
];
