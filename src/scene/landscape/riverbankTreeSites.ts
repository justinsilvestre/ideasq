import { createSeededRandom, randomBetween } from "../../createSeededRandom";
import { unterracedHeightAt } from "../../layout/siteGeography";
import type { InstanceSite } from "../town/InstancedBuildings";
import { treeAt } from "../town/treeAt";
import { riverPointFrames } from "./riverBends";
import {
  RIVER_MOUTH_START_Z,
  RIVER_TOWN_REACH,
  riverCentreLine,
  riverWidthAt,
} from "./riverCourse";
import { lakeBeachWidthAt, lakeShoreZAt } from "./lakeShore";
import { isKeptClearForTown } from "./riverbankKeepOuts";

type Planting = { spacing: [number, number]; setback: [number, number] };

/** How trees are spaced along each bank and set back from the water's edge, in metres, past the town and in the valley. */
const TOWN_PLANTING = {
  spacing: [18, 25],
  setback: [8, 15],
} satisfies Planting;
const VALLEY_PLANTING = {
  spacing: [15, 30],
  setback: [10, 18],
} satisfies Planting;
const CROWN_SIZE_M: [number, number] = [2.4, 4];
/** Trees stop short of the river's flaring mouth and the beach beyond it. */
const SOUTHERNMOST_Z = RIVER_MOUTH_START_Z - 15;

/**
 * Returns trees along both banks of the river, standing back from the water on the ground's height.
 * They keep off the beach and, past the town, clear of the tram bridge, the distribution yard and the spaceships' plazas.
 */
export function riverbankTreeSites() {
  const random = createSeededRandom(2741);
  const frames = riverPointFrames(riverCentreLine(), 1);
  const sites: InstanceSite[] = [];
  for (const side of [-1, 1]) {
    let travelled = 0;
    let nextTreeAt = 0;
    frames.forEach(({ point, across }, index) => {
      const previous = frames[index - 1]?.point ?? point;
      travelled += Math.hypot(point[0] - previous[0], point[1] - previous[1]);
      if (travelled < nextTreeAt) return;
      const { spacing, setback } = plantingAt(point[1]);
      nextTreeAt = travelled + randomBetween(random, ...spacing);
      const offset =
        side * (riverWidthAt(point[1]) / 2 + randomBetween(random, ...setback));
      const x = point[0] + across[0] * offset;
      const z = point[1] + across[1] * offset;
      if (z > SOUTHERNMOST_Z || isOnBeach(x, z) || isKeptClearForTown(x, z))
        return;
      sites.push({
        ...treeAt({ x, z }, random, CROWN_SIZE_M),
        y: unterracedHeightAt(x, z),
      });
    });
  }
  return sites;
}

function isOnBeach(x: number, z: number) {
  return z > lakeShoreZAt(x) - lakeBeachWidthAt(x);
}

function plantingAt(z: number) {
  return z >= RIVER_TOWN_REACH[0] ? TOWN_PLANTING : VALLEY_PLANTING;
}
