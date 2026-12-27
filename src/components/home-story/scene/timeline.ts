import { seg } from "@/components/three/scrollStory";

/**
 * The home story as numbers. p = 0 is the hero; 1…6 are the steps in
 * content/story.ts. Every scene part reads this, so timing lives in one place.
 *
 *   0 hero   1 tired   2 nurse   3 lab   4 doctor   5 band   6 happy
 */
export function timeline(p: number) {
  const green = seg(p, 3.6, 3.95);
  return {
    /** Heart bubble above Dadaji: amber "not quite right" turns green "all good". */
    worry: seg(p, 0.25, 0.85) * (1 - green),
    green,
    /** The door swings open for the nurse, then for the doctor. */
    door: seg(p, 1.08, 1.3) * (1 - seg(p, 1.85, 2.05)) + seg(p, 3.0, 3.2) * (1 - seg(p, 3.75, 3.95)),
    nurseIn: p > 1.1,
    nurseWalk: seg(p, 1.15, 1.75),
    tubeFill: seg(p, 1.8, 2.05),
    tubeFly: seg(p, 2.15, 2.8),
    labWork: seg(p, 2.7, 2.9) * (1 - seg(p, 3.4, 3.6)),
    ticks: seg(p, 2.85, 3.0) * (1 - seg(p, 3.5, 3.7)),
    /** The lab result becomes a report and travels to the doctor's hand. */
    report: seg(p, 2.95, 3.1),
    reportFly: seg(p, 3.1, 3.65),
    doctorIn: p > 2.95,
    doctorWalk: seg(p, 3.05, 3.6),
    /** Dadaji's daughter's home, in another city, appears for the band step. */
    family: seg(p, 3.9, 4.3),
    /** The band glows and sends a signal to the family's phone. */
    band: seg(p, 4.15, 4.45) * (1 - seg(p, 5.55, 5.95)),
    signal: seg(p, 4.35, 4.9),
    phoneLit: seg(p, 4.75, 4.95),
    /** Dadaji stands; everyone celebrates. */
    stand: seg(p, 5.25, 5.55),
    celebrate: seg(p, 5.55, 5.9),
  };
}

export type Timeline = ReturnType<typeof timeline>;
