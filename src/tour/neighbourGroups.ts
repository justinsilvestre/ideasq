import type { Footprint } from "./Footprint";

/** Buildings closer together than this, centre to centre, belong to one group. */
const NEIGHBOUR_DISTANCE_M = 80;

/**
 * Splits footprints into groups of neighbours, each linked one to the next, so that a close view can show one group in detail.
 * The groups come in order from south to north by their southmost building, and each keeps its footprints in their given order.
 */
export function neighbourGroups(footprints: readonly Footprint[]) {
  const groups: Footprint[][] = [];
  for (const footprint of [...footprints].sort((a, b) => b.z - a.z))
    if (!groups.some((group) => group.includes(footprint)))
      groups.push(groupAround(footprint, footprints));
  return groups;
}

/** Returns the index of the group with the building nearest to a point on the ground. */
export function groupNearest(
  groups: readonly (readonly Footprint[])[],
  x: number,
  z: number,
) {
  const distanceTo = (group: readonly Footprint[]) =>
    Math.min(
      ...group.map((footprint) => Math.hypot(footprint.x - x, footprint.z - z)),
    );
  const distances = groups.map(distanceTo);
  return distances.indexOf(Math.min(...distances));
}

function groupAround(seed: Footprint, footprints: readonly Footprint[]) {
  const group = [seed];
  for (const member of group)
    for (const candidate of footprints)
      if (!group.includes(candidate) && areNeighbours(member, candidate))
        group.push(candidate);
  return footprints.filter((footprint) => group.includes(footprint));
}

function areNeighbours(a: Footprint, b: Footprint) {
  return Math.hypot(a.x - b.x, a.z - b.z) < NEIGHBOUR_DISTANCE_M;
}
