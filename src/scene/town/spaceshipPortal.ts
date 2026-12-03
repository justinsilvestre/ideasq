import type { BufferGeometry } from "three";
import {
  BoxGeometry,
  LatheGeometry,
  RingGeometry,
  Shape,
  ShapeGeometry,
  Vector2,
} from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { SPACESHIP_HULL } from "../../layout/spaceshipSize";
import { pebbleRadiusAt } from "./spaceshipPebble";

const HULL_RADIUS_M = SPACESHIP_HULL.diameter / 2;
const PORTAL_WIDTH_M = 14;
const BACK_RADIUS_M = HULL_RADIUS_M * 0.8;
const CANOPY_DEPTH_M = 4;

/** The hull's lowest point lies this far below the plaza, so that the ship looks settled into the ground. */
export const HULL_SINK_M = 1.5;

/** Half the angle the entrance spans, centred on the ship's front, its +z side. */
export const PORTAL_HALF_ANGLE = PORTAL_WIDTH_M / 2 / HULL_RADIUS_M;

/** The height of the entrance's head above the hull's lowest point. */
export const PORTAL_TOP_Y_M = SPACESHIP_HULL.height * 0.42;

/**
 * Builds the entrance, a tall recess cut into the front of the hull, with heights measured from the hull's lowest point:
 * its lit back wall, and its sides and ceiling, which reaches out as a canopy.
 */
export function portalGeometries() {
  return {
    portalBack: new LatheGeometry(
      [
        new Vector2(BACK_RADIUS_M, HULL_SINK_M),
        new Vector2(BACK_RADIUS_M, PORTAL_TOP_Y_M),
      ],
      12,
      -PORTAL_HALF_ANGLE,
      2 * PORTAL_HALF_ANGLE,
    ),
    portalReveal: mergeGeometries([
      ceiling(),
      side(-PORTAL_HALF_ANGLE),
      side(PORTAL_HALF_ANGLE),
      ...[-0.5, 0, 0.5].map((share) => mullion(share * PORTAL_HALF_ANGLE)),
    ]) as BufferGeometry,
  };
}

/** Builds the recess's ceiling, which carries on past the hull as a shallow canopy over the doorway. */
function ceiling() {
  const outer = pebbleRadiusAt(SPACESHIP_HULL, PORTAL_TOP_Y_M) + CANOPY_DEPTH_M;
  return new RingGeometry(
    BACK_RADIUS_M,
    outer,
    12,
    1,
    Math.PI / 2 - PORTAL_HALF_ANGLE,
    2 * PORTAL_HALF_ANGLE,
  )
    .rotateX(Math.PI / 2)
    .translate(0, PORTAL_TOP_Y_M, 0);
}

/** Builds one side wall of the recess, reaching from the back wall out to the hull's surface. */
function side(angle: number) {
  const heights = Array.from(
    { length: 13 },
    (_, index) => HULL_SINK_M + ((PORTAL_TOP_Y_M - HULL_SINK_M) * index) / 12,
  );
  const outline = heights.map(
    (y) =>
      new Vector2(
        Math.max(BACK_RADIUS_M, pebbleRadiusAt(SPACESHIP_HULL, y) + 0.1),
        y,
      ),
  );
  const shape = new Shape([
    new Vector2(BACK_RADIUS_M, HULL_SINK_M),
    ...outline,
    new Vector2(BACK_RADIUS_M, PORTAL_TOP_Y_M),
  ]);
  // The shape is drawn with x as the distance from the axis; turning it this way lines it up with the lathe's angle.
  return new ShapeGeometry(shape).rotateY(angle - Math.PI / 2);
}

/** Builds an upright bar in front of the lit back wall, dividing it into tall panes. */
function mullion(angle: number) {
  const height = PORTAL_TOP_Y_M - HULL_SINK_M;
  return new BoxGeometry(0.5, height, 0.5)
    .translate(0, HULL_SINK_M + height / 2, BACK_RADIUS_M + 0.3)
    .rotateY(angle);
}
