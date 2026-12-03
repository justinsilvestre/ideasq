import type { Building, BuildingUse } from "./sitePlan";
import type { Random } from "../createSeededRandom";
import { randomBetween } from "../createSeededRandom";

/**
 * One section of a building, standing in a row under the building's shared roof.
 * `width` is its frontage along the row, and `rotation` turns it about its centre, in radians.
 */
export type House = {
  x: number;
  z: number;
  width: number;
  depth: number;
  height: number;
  rotation: number;
  tone: number;
};

const MIN_FRONTAGE_M = 6;
const MAX_FRONTAGE_M = 11;
const STOREY_M = 3.2;
const PLINTH_M = 0.4;

const SPLIT_USES = new Set<BuildingUse>(["home", "workshop"]);

/** Returns the height of a building's walls, where its roof begins. */
export function eaveHeightOf(building: Pick<Building, "storeys">) {
  return building.storeys * STOREY_M + PLINTH_M;
}

/**
 * Splits a row of homes or workshops into sections of uneven width and alignment, all as tall as the building.
 * Other shared buildings stay whole but are given the same small irregularities.
 */
export function splitIntoHouses(building: Building, random: Random): House[] {
  const runsAlongX = building.width >= building.depth;
  const length = runsAlongX ? building.width : building.depth;
  const depth = runsAlongX ? building.depth : building.width;
  const frontages = SPLIT_USES.has(building.use)
    ? splitLength(length, random)
    : [length];
  const baseRotation = runsAlongX ? 0 : Math.PI / 2;
  let start = -length / 2;
  return frontages.map((frontage) => {
    const along = start + frontage / 2;
    start += frontage;
    const across = randomBetween(random, -0.6, 0.6);
    return {
      x: building.x + (runsAlongX ? along : across),
      z: building.z + (runsAlongX ? across : along),
      width: frontage,
      depth: depth + randomBetween(random, -1.2, 0.4),
      height: eaveHeightOf(building),
      rotation: baseRotation + randomBetween(random, -0.03, 0.03),
      tone: random(),
    };
  });
}

function splitLength(length: number, random: Random) {
  const frontages: number[] = [];
  let remaining = length;
  while (remaining > MAX_FRONTAGE_M + MIN_FRONTAGE_M) {
    const frontage = randomBetween(random, MIN_FRONTAGE_M, MAX_FRONTAGE_M);
    frontages.push(frontage);
    remaining -= frontage;
  }
  return [...frontages, remaining];
}
