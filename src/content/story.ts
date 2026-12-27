/**
 * The home-page story, told by the 3D scene. One step per scroll stop; step 0
 * is the hero. Captions are written so a child could follow them, because the
 * animation carries the meaning and the words only confirm it.
 *
 * Timing for each step lives in components/home-story/scene/timeline.ts and
 * its camera shot in components/home-story/scene/shots.ts. Keep all three in step.
 */
export type StoryStep = { id: string; caption: string; detail: string };

export const storySteps: StoryStep[] = [
  {
    id: "tired",
    caption: "Dadaji feels a little tired.",
    detail: "Sugar creeping up, blood pressure edging higher. Small signs like these are easy to miss, and they rarely hurt at first.",
  },
  {
    id: "nurse",
    caption: "Ding-dong. The nurse comes home.",
    detail: "Every 10 days a nurse checks blood pressure, sugar and oxygen in his own chair, and takes a blood sample when the doctor asks.",
  },
  {
    id: "lab",
    caption: "The blood goes to the lab.",
    detail: "Our partner lab runs the tests. No queues, no trips across the city.",
  },
  {
    id: "doctor",
    caption: "The doctor explains, simply.",
    detail: "A doctor reads every report next to the last one, and says what it means and what to do next, in plain words.",
  },
  {
    id: "band",
    caption: "The band keeps watch.",
    detail: "A screenless band tracks heart rate, sleep and steps. If something changes, the Health Manager calls, and the family knows too.",
  },
  {
    id: "happy",
    caption: "Healthy, and happy at home.",
    detail: "Problems caught early, before they become emergencies. More good years at home.",
  },
];
