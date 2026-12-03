import { Vector2 } from "three";
import type { Pebble } from "../../layout/spaceshipSize";

/** Returns the hull's radius at height `y` above its lowest point, or zero beyond its top and bottom. */
export function pebbleRadiusAt(
  { diameter, height, exponent }: Pebble,
  y: number,
) {
  const share = Math.min(1, Math.abs(y / (height / 2) - 1));
  return (diameter / 2) * (1 - share ** exponent) ** (1 / exponent);
}

/**
 * Returns the hull's outline between two heights above its lowest point, from bottom to top, as points for a lathe.
 * An `outset` moves the outline that many metres outward, so that a surface drawn from it sits just proud of the hull.
 */
export function pebbleProfile(
  pebble: Pebble,
  [fromY, toY]: [number, number],
  steps: number,
  outset = 0,
) {
  const from = angleAtHeight(pebble, fromY);
  const to = angleAtHeight(pebble, toY);
  return Array.from({ length: steps + 1 }, (_, index) =>
    pointAtAngle(pebble, from + ((to - from) * index) / steps, outset),
  );
}

// The outline is traced by an angle from −π/2 at the bottom to π/2 at the top,
// with r = radius · cos^(2/n) and y = halfHeight · sin^(2/n), which spaces the points evenly along the curve.
function angleAtHeight({ height, exponent }: Pebble, y: number) {
  const share = Math.max(-1, Math.min(1, y / (height / 2) - 1));
  return Math.sign(share) * Math.asin(Math.abs(share) ** (exponent / 2));
}

function pointAtAngle(pebble: Pebble, angle: number, outset: number) {
  const halfHeight = pebble.height / 2;
  const power = 2 / pebble.exponent;
  const sine = Math.sin(angle);
  return new Vector2(
    (pebble.diameter / 2 + outset) * Math.cos(angle) ** power,
    halfHeight +
      (halfHeight + outset) * Math.sign(sine) * Math.abs(sine) ** power,
  );
}
