import { createSeededRandom, randomBetween } from "../../createSeededRandom";
import type { Random } from "../../createSeededRandom";
import type { InstanceSite } from "../town/InstancedBuildings";
import { LAKE_HALF_WIDTH_M } from "./lakeGeometry";
import { isReedyShoreAt, lakeShoreZAt } from "./lakeShore";

const SPACING_M = 6;
/** How far the clumps of the first row stand from the shore, landward (negative) or out in the water. */
const INNER_ROW_SPREAD_M: [number, number] = [-2, 3];
const OUTER_ROW_SPREAD_M: [number, number] = [3, 6];
const OUTER_ROW_SHARE = 0.4;
/** Clump heights in metres. A clump is about twice as wide as it is tall. */
const HEIGHT_M: [number, number] = [1.5, 2.5];
const REED_COLOURS = ["#7f9a4a", "#89a352", "#748f45"];

/** Returns clumps of reeds in dense runs along the reedy stretches of the lake's shore. A site's scale is the clump's height in metres. */
export function lakeReedSites() {
  const random = createSeededRandom(5303);
  const sites: InstanceSite[] = [];
  for (let x = -LAKE_HALF_WIDTH_M; x <= LAKE_HALF_WIDTH_M; x += SPACING_M) {
    const inner = clumpNear(x, INNER_ROW_SPREAD_M, random);
    const outer = clumpNear(x, OUTER_ROW_SPREAD_M, random);
    const hasOuter = random() < OUTER_ROW_SHARE;
    if (isReedyShoreAt(inner.x)) sites.push(inner);
    if (hasOuter && isReedyShoreAt(outer.x)) sites.push(outer);
  }
  return sites;
}

function clumpNear(x: number, spread: [number, number], random: Random) {
  const clumpX = x + randomBetween(random, -SPACING_M / 4, SPACING_M / 4);
  return {
    x: clumpX,
    z: lakeShoreZAt(clumpX) + randomBetween(random, ...spread),
    rotation: randomBetween(random, 0, 2 * Math.PI),
    scale: randomBetween(random, ...HEIGHT_M),
    color: REED_COLOURS[Math.floor(random() * REED_COLOURS.length)],
  } satisfies InstanceSite;
}
