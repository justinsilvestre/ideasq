import { riverXAt, SHORE_Z } from "../../layout/siteGeography";
import {
  createSeededRandom,
  randomBetween,
} from "../../neighbourhoodSlice/createSeededRandom";

/** The pasture begins level with the town's southern half, downstream of the town's water intake. */
const NORTH_Z = 250;
const SOUTH_Z = SHORE_Z - 20;
const EAST_X = 1100;
const RIVER_SETBACK_M = 40;
const EDGE_SAMPLE_SPACING_M = 50;
const BUFFALO_FENCE_CLEARANCE_M = 20;

/** Returns the buffalo pasture's boundary as [x, z] points: a field on the river's east bank, downstream of the town. */
export function pastureOutline() {
  const riverSide: [number, number][] = [];
  for (let z = NORTH_Z; z < SOUTH_Z; z += EDGE_SAMPLE_SPACING_M)
    riverSide.push(pastureWestEdgeAt(z));
  riverSide.push(pastureWestEdgeAt(SOUTH_Z));
  return [...riverSide, [EAST_X, SOUTH_Z], [EAST_X, NORTH_Z]] satisfies [
    number,
    number,
  ][];
}

/** Scatters `count` buffalo inside the pasture, in the same places for the same `seed`. */
export function placeBuffalo(count: number, seed: number) {
  const random = createSeededRandom(seed);
  return Array.from({ length: count }, () => {
    const z = randomBetween(
      random,
      NORTH_Z + BUFFALO_FENCE_CLEARANCE_M,
      SOUTH_Z - BUFFALO_FENCE_CLEARANCE_M,
    );
    const westX = pastureWestEdgeAt(z)[0] + BUFFALO_FENCE_CLEARANCE_M;
    const x = randomBetween(random, westX, EAST_X - BUFFALO_FENCE_CLEARANCE_M);
    return { x, z, heading: randomBetween(random, 0, Math.PI * 2) };
  });
}

function pastureWestEdgeAt(z: number): [number, number] {
  return [riverXAt(z) + RIVER_SETBACK_M, z];
}
