import { createSeededRandom, randomBetween } from "../../createSeededRandom";
import type { Random } from "../../createSeededRandom";
import { unterracedHeightAt } from "../../layout/siteGeography";
import type { InstanceSite } from "../town/InstancedBuildings";
import { treeAt } from "../town/treeAt";
import { riverPointFrames } from "./riverBends";
import { RIVER_MOUTH_APPROACH_M } from "./riverBankLines";
import {
  RIVER_MOUTH_Z,
  RIVER_TOWN_REACH,
  riverCentreLine,
  riverWidthAt,
} from "./riverCourse";
import { lakeBeachWidthAt, lakeShoreZAt } from "./lakeShore";
import { isKeptClearForTown } from "./riverbankKeepOuts";

/** The least and greatest distances, in metres, at which trees stand back from the water's edge, past the town and in the valley. */
const TOWN_SETBACK_M: [number, number] = [8, 15];
const VALLEY_SETBACK_M: [number, number] = [9, 45];
/** Trees grow in loose groups: a few of them this far apart along the bank, then a stretch of open bank this long. */
const SPACING_IN_GROUP_M: [number, number] = [5, 16];
const OPEN_BANK_M: [number, number] = [35, 130];
/** The share of trees that are followed by a stretch of open bank. */
const GROUP_END_SHARE = 0.3;
const CROWN_SIZE_M: [number, number] = [2.2, 4.4];
/** Trees stop short of the river's mouth, where its banks curve apart, and of the beach that turns up them. */
const SOUTHERNMOST_Z = RIVER_MOUTH_Z - RIVER_MOUTH_APPROACH_M - 15;

/**
 * Returns trees along both banks of the river, standing back from the water on the ground's height.
 * They grow in loose groups of uneven size, with open bank between, and most stand near the water.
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
      nextTreeAt = travelled + spacingAfterTree(random);
      const offset =
        side * (riverWidthAt(point[1]) / 2 + setbackAt(point[1], random));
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

function spacingAfterTree(random: Random) {
  const range = random() < GROUP_END_SHARE ? OPEN_BANK_M : SPACING_IN_GROUP_M;
  return randomBetween(random, ...range);
}

/** Returns a distance from the water for a tree, more often near the least distance than the greatest. */
function setbackAt(z: number, random: Random) {
  const [least, greatest] =
    z >= RIVER_TOWN_REACH[0] ? TOWN_SETBACK_M : VALLEY_SETBACK_M;
  return least + (greatest - least) * random() ** 2;
}
