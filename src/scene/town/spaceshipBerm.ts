import { BufferGeometry, Float32BufferAttribute, Vector2 } from "three";
import type { Pebble } from "../../layout/spaceshipSize";
import { pebbleRadiusAt } from "./spaceshipPebble";

const BERM_SPREAD_M = 11;
const ROUND_SEGMENTS = 120;
const SECTION_STEPS = 8;

/**
 * Returns how high the berm stands at `angle` radians from the ship's front, as a share of its full height:
 * zero within `openingHalfAngle` of the front, rising smoothly to one over a further `fade` radians.
 */
export function bermTaper(
  angle: number,
  openingHalfAngle: number,
  fade: number,
) {
  const fromFront = Math.abs(Math.atan2(Math.sin(angle), Math.cos(angle)));
  const share = Math.min(1, Math.max(0, (fromFront - openingHalfAngle) / fade));
  return share * share * (3 - 2 * share);
}

/**
 * Returns the cross-section of the earth berm banked against the hull, from where it meets the hull down to the ground,
 * with the hull's lowest point on the ground. `taper` scales its height, from flat at zero to a fifth of the hull at one.
 */
export function bermSection(pebble: Pebble, taper: number, steps: number) {
  const crestY = pebble.height / 5;
  const crestRadius = pebbleRadiusAt(pebble, crestY);
  return [
    new Vector2(crestRadius - 1, crestY * taper),
    ...Array.from({ length: steps + 1 }, (_, index) => {
      const share = index / steps;
      return new Vector2(
        crestRadius + BERM_SPREAD_M * share,
        (crestY * taper * (1 + Math.cos(Math.PI * share))) / 2,
      );
    }),
  ];
}

/**
 * Builds the berm all round the hull except for an opening at the front, the ship's +z side,
 * sinking smoothly to the ground on either side of the opening.
 */
export function bermGeometry(
  pebble: Pebble,
  openingHalfAngle: number,
  fade: number,
) {
  const span = Math.PI * 2 - 2 * openingHalfAngle;
  const rings = Array.from({ length: ROUND_SEGMENTS + 1 }, (_, index) => {
    const angle = openingHalfAngle + (span * index) / ROUND_SEGMENTS;
    const taper = bermTaper(angle, openingHalfAngle, fade);
    return bermSection(pebble, taper, SECTION_STEPS).map(({ x, y }) => [
      x * Math.sin(angle),
      y,
      x * Math.cos(angle),
    ]);
  });
  const geometry = new BufferGeometry();
  geometry.setAttribute(
    "position",
    new Float32BufferAttribute(rings.flat(2), 3),
  );
  geometry.setIndex(gridIndices(rings.length, rings[0]?.length ?? 0));
  geometry.computeVertexNormals();
  return geometry;
}

/** Returns the triangle corners that join each ring of points to the next. */
function gridIndices(ringCount: number, ringSize: number) {
  const indices: number[] = [];
  for (let ring = 0; ring < ringCount - 1; ring += 1)
    for (let point = 0; point < ringSize - 1; point += 1) {
      const a = ring * ringSize + point;
      const b = a + ringSize;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  return indices;
}
