import { timeline, type Timeline } from "./timeline";

/**
 * Per-frame values shared by the scene. The camera rig (mounted first)
 * updates them at the start of each frame; everything else only reads.
 */
export const live: { p: number; tl: Timeline; time: number; reducedMotion: boolean } = {
  p: 0,
  tl: timeline(0),
  time: 0,
  reducedMotion: false,
};

export function updateLive(p: number, time: number, reducedMotion: boolean) {
  live.p = p;
  live.tl = timeline(p);
  live.time = time;
  live.reducedMotion = reducedMotion;
}
