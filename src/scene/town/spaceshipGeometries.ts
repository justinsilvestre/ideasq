import type { BufferGeometry } from "three";
import { LatheGeometry } from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { SPACESHIP_HULL } from "../../layout/spaceshipSize";
import { bermGeometry } from "./spaceshipBerm";
import { pebbleProfile } from "./spaceshipPebble";
import {
  PORTAL_HALF_ANGLE,
  PORTAL_TOP_Y_M,
  portalGeometries,
} from "./spaceshipPortal";

const HEIGHT = SPACESHIP_HULL.height;
const HULL_RADIUS_M = SPACESHIP_HULL.diameter / 2;
const ROUND_SEGMENTS = 120;
const WINDOW_COUNT = 30;
const WINDOW_WIDTH_M = 2.2;
const BERM_FADE = 0.45;

/** Builds the shapes shared by every ship, with heights measured from the hull's lowest point. */
export function spaceshipGeometries() {
  return {
    hull: mergeAll([
      hullPatch([PORTAL_TOP_Y_M, HEIGHT], 0, Math.PI * 2),
      hullPatch(
        [0, PORTAL_TOP_Y_M],
        PORTAL_HALF_ANGLE,
        Math.PI * 2 - 2 * PORTAL_HALF_ANGLE,
      ),
    ]),
    solarSkin: lathe(
      pebbleProfile(SPACESHIP_HULL, [HEIGHT * 0.78, HEIGHT], 12, 0.08),
    ),
    windows: mergeAll(windowAngles().map(windowSlot)),
    berm: bermGeometry(SPACESHIP_HULL, PORTAL_HALF_ANGLE + 0.04, BERM_FADE),
    ...portalGeometries(),
  };
}

function hullPatch(
  heights: [number, number],
  phiStart: number,
  phiLength: number,
) {
  return lathe(pebbleProfile(SPACESHIP_HULL, heights, 24), phiStart, phiLength);
}

/** Returns the angles of the window slots, evenly spaced round the hull but leaving the entrance clear. */
function windowAngles() {
  return Array.from(
    { length: WINDOW_COUNT },
    (_, index) => ((index + 0.5) / WINDOW_COUNT) * Math.PI * 2,
  ).filter(
    (angle) =>
      Math.abs(Math.atan2(Math.sin(angle), Math.cos(angle))) >
      PORTAL_HALF_ANGLE + 0.2,
  );
}

function windowSlot(angle: number) {
  const width = WINDOW_WIDTH_M / HULL_RADIUS_M;
  return lathe(
    pebbleProfile(SPACESHIP_HULL, [HEIGHT * 0.26, HEIGHT * 0.62], 6, 0.06),
    angle - width / 2,
    width,
  );
}

function lathe(
  profile: ReturnType<typeof pebbleProfile>,
  phiStart = 0,
  phiLength = Math.PI * 2,
) {
  const segments = Math.max(
    1,
    Math.round((ROUND_SEGMENTS * phiLength) / (Math.PI * 2)),
  );
  return new LatheGeometry(profile, segments, phiStart, phiLength);
}

function mergeAll(geometries: BufferGeometry[]) {
  return mergeGeometries(geometries) ?? geometries[0];
}
