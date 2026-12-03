import { HOUSE_GROUP_PLOT } from "../neighbourhoodSlice/layout/sitePlan";
import type { Site } from "./polarPlacement";
import { MAIN_PATH_WIDTH_M } from "./townDimensions";
import { rotationFacingCentre } from "./polarPlacement";

/** Width of the lanes between plots, as in the neighbourhood slice. */
export const LANE_WIDTH_M = 6;

const PLOT_PITCH_M = HOUSE_GROUP_PLOT.width + LANE_WIDTH_M;

/**
 * How far plots keep from a boundary between sectors: half a main path,
 * so that the route along any boundary, shared by the sectors either side, can be a main path.
 */
const BOUNDARY_SETBACK_M = MAIN_PATH_WIDTH_M / 2;

/**
 * Returns the distances from the centre of rings of house-group plots, outermost first,
 * with a lane between rings and along the town edge.
 */
export function ringRadii(innerLimit: number, outerLimit: number) {
  const radii: number[] = [];
  const halfDepth = HOUSE_GROUP_PLOT.depth / 2;
  let radius = outerLimit - LANE_WIDTH_M - halfDepth;
  while (radius - halfDepth >= innerLimit) {
    radii.push(radius);
    radius -= HOUSE_GROUP_PLOT.depth + LANE_WIDTH_M;
  }
  return radii;
}

/**
 * Counts the plots that fit side by side on a ring within one sector,
 * keeping clear of the paths along the sector's edges.
 */
export function slotCountInRing(ringRadius: number, sectorAngle: number) {
  const halfAngle = sectorAngle / 2;
  const innerEdge = ringRadius - HOUSE_GROUP_PLOT.depth / 2;
  const halfRoom =
    innerEdge * Math.tan(halfAngle) - BOUNDARY_SETBACK_M / Math.cos(halfAngle);
  return Math.max(0, Math.floor((2 * halfRoom + LANE_WIDTH_M) / PLOT_PITCH_M));
}

/**
 * Returns where house-group plots stand in one sector, innermost ring first.
 * Plots on a ring stand side by side, parallel to each other, with their fronts toward the centre.
 */
export function plotSlotsInSector(
  bisectorAngle: number,
  sectorAngle: number,
  radii: number[],
): Site[] {
  const rotation = rotationFacingCentre(bisectorAngle);
  const along = { x: Math.cos(bisectorAngle), z: Math.sin(bisectorAngle) };
  const across = { x: -along.z, z: along.x };
  return [...radii]
    .sort((a, b) => a - b)
    .flatMap((radius) => {
      const count = slotCountInRing(radius, sectorAngle);
      return Array.from({ length: count }, (_, index) => {
        const offset = (index - (count - 1) / 2) * PLOT_PITCH_M;
        return {
          x: along.x * radius + across.x * offset,
          z: along.z * radius + across.z * offset,
          rotation,
        };
      });
    });
}
