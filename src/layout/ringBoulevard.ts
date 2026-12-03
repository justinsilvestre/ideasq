import {
  CLINIC_PLAN,
  DISTRIBUTION_CENTRE_PLAN,
  MEETING_HALL_PLAN,
  WORKSHOPS_PLAN,
} from "./neighbourhoodCentrePlans";
import { siteAt } from "./polarPlacement";

/**
 * The ring boulevard: a band of park around the town, between the second and third rows of house groups.
 * It carries the tram's circle line, and each neighbourhood's centre stands in it around a tram stop.
 */
export const RING_BOULEVARD = { innerRadius: 307, outerRadius: 339 };

/** Distances from the town centre of the circle line's two tracks. */
export const TRAM_RING_RADII = [311.2, 314.8];

/** Width of the bed under each tram track. */
export const TRACK_BED_WIDTH_M = 2.6;

/** Width, along the boulevard, of the paved square around each neighbourhood's tram stop. */
export const STOP_SQUARE_WIDTH_M = 32;

/**
 * A neighbourhood centre's buildings, which face the tracks from the boulevard's outer side.
 * `along` is the distance along the boulevard from the tram stop, positive toward the neighbourhood's greenway,
 * and `radius` is the distance from the town centre.
 * The meeting hall and the distribution centre stand either side of the square.
 */
export const NEIGHBOURHOOD_CENTRE_PLAN = [
  { ...WORKSHOPS_PLAN, along: -64, radius: 325 },
  { ...DISTRIBUTION_CENTRE_PLAN, along: -28, radius: 329 },
  { ...MEETING_HALL_PLAN, along: 30, radius: 327.5 },
  { ...CLINIC_PLAN, along: 52, radius: 326 },
];

/**
 * Returns the site `along` metres along the boulevard from the stop at `stopAngle`, turned to face the town centre.
 * `greenwayDirection` is 1 when the neighbourhood's greenway lies toward larger angles, and -1 otherwise.
 */
export function siteOnBoulevard(
  stopAngle: number,
  item: { along: number; radius: number },
  greenwayDirection: 1 | -1,
) {
  const angle = stopAngle + (greenwayDirection * item.along) / item.radius;
  return siteAt(angle, item.radius);
}
