import type { CameraView } from "./CameraView";

/** Eases a glide's progress from 0 to 1 so that it starts and ends gently. */
export function easeInOut(progress: number) {
  const t = Math.min(Math.max(progress, 0), 1);
  return t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
}

/** Returns the camera view a fraction `amount` of the way from one view to another. */
export function interpolateView(
  from: CameraView,
  to: CameraView,
  amount: number,
) {
  return {
    position: lerpPoint(from.position, to.position, amount),
    target: lerpPoint(from.target, to.target, amount),
  } satisfies CameraView;
}

function lerpPoint(
  [ax, ay, az]: CameraView["position"],
  [bx, by, bz]: CameraView["position"],
  amount: number,
) {
  return [
    ax + (bx - ax) * amount,
    ay + (by - ay) * amount,
    az + (bz - az) * amount,
  ] as const;
}
