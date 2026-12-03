import type { Footprint } from "./Footprint";

/** Buildings closer together than this, centre to centre, are framed as one group. */
const NEIGHBOUR_DISTANCE_M = 80;

/**
 * Returns the footprints a stop's camera should frame.
 * Where the buildings are spread across the town, it frames only the southmost group of neighbours,
 * so that a close view shows one of them in detail.
 */
export function framedFootprints(footprints: readonly Footprint[]) {
  const [southmost] = [...footprints].sort((a, b) => b.z - a.z);
  if (!southmost) return [];
  const group = [southmost];
  for (const member of group)
    for (const candidate of footprints)
      if (!group.includes(candidate) && areNeighbours(member, candidate))
        group.push(candidate);
  return footprints.filter((footprint) => group.includes(footprint));
}

function areNeighbours(a: Footprint, b: Footprint) {
  return Math.hypot(a.x - b.x, a.z - b.z) < NEIGHBOUR_DISTANCE_M;
}
