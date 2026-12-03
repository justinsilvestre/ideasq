/** The longest time one frame may move an animation on, so that a stalled frame pauses the motion instead of skipping part of it. */
const LONGEST_STEP_SECONDS = 1 / 15;

/** Returns how far an animation should move on in a frame that took `frameSeconds`. */
export function animationSeconds(frameSeconds: number) {
  return Math.min(frameSeconds, LONGEST_STEP_SECONDS);
}
