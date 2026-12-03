import { nearestOnPolyline } from "../../layout/nearestOnPolyline";
import type { Site } from "../../layout/polarPlacement";
import { placeInSite, siteAt } from "../../layout/polarPlacement";
import { TRAM_RING_RADII } from "../../layout/ringBoulevard";
import {
  CIRCLE_LINE_STOPS,
  CROSS_LINE_PATH,
  CROSS_LINE_STOPS,
} from "../../layout/tramLines";

/** How far a platform's middle lies from the middle of its track. */
const PLATFORM_OFFSET_M = 3.1;

/** Returns a site on the cross line at `stop`, turned so that its width runs along the track. */
function trackSiteAt(stop: { x: number; z: number }): Site {
  const { heading } = nearestOnPolyline(stop, CROSS_LINE_PATH);
  return { x: stop.x, z: stop.z, rotation: -heading };
}

const CROSS_LINE_TRACK_SITES = CROSS_LINE_STOPS.map(trackSiteAt);

/** The circle line's platforms stand outside the outer track, on the side of the neighbourhood centre. */
const CIRCLE_LINE_PLATFORM_RADIUS_M =
  Math.max(...TRAM_RING_RADII) + PLATFORM_OFFSET_M;

export const PLATFORM_SITES = [
  ...CROSS_LINE_TRACK_SITES.map((site) =>
    placeInSite({ x: 0, z: PLATFORM_OFFSET_M }, site),
  ),
  ...CIRCLE_LINE_STOPS.map(({ angle }) =>
    siteAt(angle, CIRCLE_LINE_PLATFORM_RADIUS_M),
  ),
];

/** Trams waiting at a few stops: two on the cross line and three on the circle line's outer track. */
export const TRAM_SITES = [
  ...[3, 8].flatMap((index) => CROSS_LINE_TRACK_SITES[index] ?? []),
  ...[1, 4, 8].flatMap((index) => {
    const stop = CIRCLE_LINE_STOPS[index];
    return stop ? [siteAt(stop.angle, Math.max(...TRAM_RING_RADII))] : [];
  }),
];
