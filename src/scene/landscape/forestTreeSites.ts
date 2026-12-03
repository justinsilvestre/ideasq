import { createSeededRandom, randomBetween } from "../../createSeededRandom";
import type { Random } from "../../createSeededRandom";
import { SHORE_Z } from "../../layout/siteGeography";
import type { InstanceSite } from "../town/InstancedBuildings";
import { isWoodedAt, surfaceHeightAt } from "./forestCover";

const CROWN_COLOURS = ["#2f6b34", "#3f8a3a", "#285c2e", "#4a7f3a"];
const HALF_WIDTH_M = 4500;
const NORTH_Z = -4000;
const SOUTH_Z = SHORE_Z + 250;

/** Trees stand closer together, and smaller, near the town, where they are seen up close. */
const NEAR = { reach: 1800, spacing: 20, crown: [4, 7] as [number, number] };
const FAR = {
  reach: Infinity,
  spacing: 40,
  crown: [7, 11] as [number, number],
};

/** Share of the possible spots inside the forest where a single crown is drawn above the canopy. */
const SCATTER_SHARE = 0.04;

/** How far the crown of a drawn tree sits below the canopy's surface, as a share of its radius. */
const CROWN_SINK_SHARE = 0.55;

/**
 * Returns the trees drawn to hint at the forests, whose mass the canopy surface shows:
 * a row of crowns along every edge of the forest, and a few scattered crowns rising out of it.
 */
export function forestTreeSites(seed: number) {
  const random = createSeededRandom(seed);
  return [NEAR, FAR].flatMap((band, index) =>
    bandSites(random, band, index === 0 ? 0 : NEAR.reach),
  );
}

function bandSites(
  random: Random,
  { reach, spacing, crown }: typeof NEAR,
  skipWithin: number,
) {
  const sites: InstanceSite[] = [];
  const halfWidth = Math.min(reach, HALF_WIDTH_M);
  for (let z = NORTH_Z; z < SOUTH_Z; z += spacing)
    for (let x = -halfWidth; x < halfWidth; x += spacing) {
      const treeX = x + randomBetween(random, 0, spacing);
      const treeZ = z + randomBetween(random, 0, spacing);
      if (Math.hypot(treeX, treeZ) < skipWithin) continue;
      if (Math.hypot(treeX, treeZ) > reach) continue;
      const isScattered = random() < SCATTER_SHARE;
      if (!isWoodedAt(treeX, treeZ)) continue;
      if (!isScattered && !isForestEdge(treeX, treeZ, spacing)) continue;
      const scale = randomBetween(random, ...crown);
      sites.push({
        x: treeX,
        z: treeZ,
        y: surfaceHeightAt(treeX, treeZ) - scale * CROWN_SINK_SHARE,
        rotation: randomBetween(random, 0, Math.PI),
        scale,
        color: CROWN_COLOURS[Math.floor(random() * CROWN_COLOURS.length)],
      });
    }
  return sites;
}

/** Returns whether a wooded point lies within `reach` metres of open ground. */
export function isForestEdge(x: number, z: number, reach: number) {
  return [
    [reach, 0],
    [-reach, 0],
    [0, reach],
    [0, -reach],
  ].some(([dx = 0, dz = 0]) => !isWoodedAt(x + dx, z + dz));
}
