import { createSeededRandom } from "../../createSeededRandom";
import { HOUSE_GROUP_PLAN } from "../../layout/houseGroupPlan";
import { plotsOfUse } from "../../layout/neighbourhoodSites";
import type { Site } from "../../layout/polarPlacement";
import { placeInSite } from "../../layout/polarPlacement";
import type { InstanceSite } from "./InstancedBuildings";
import { treeAt } from "./treeAt";

/** Clay-tile reds and browns. Each house group takes one, and a few of its houses take another. */
const ROOF_COLOURS = ["#c2664b", "#b85d45", "#cc7455", "#ad5a44", "#c57e58"];
const COMMON_HOUSE_ROOF_COLOUR = "#d4a35c";

/** How likely a house is to take its group's roof colour rather than another. */
const SHARED_ROOF_SHARE = 0.7;

/** Fruit and shade trees of the homegardens, in a house group's own coordinates. */
const HOMEGARDEN_TREES = [
  [-12, -8],
  [-4, -4],
  [4, -9],
  [11, -3],
  [14, 7],
  [-14, 6],
  [-6, 9],
  [6, 6],
  [27, -22],
  [-28, 12],
] satisfies [number, number][];

const TREE_SHARE = 0.85;

type HouseGroup = { site: Site; isMirrored: boolean; roofColour: string };

const random = createSeededRandom(1966);

const pickRoofColour = () =>
  ROOF_COLOURS[Math.floor(random() * ROOF_COLOURS.length)] ?? "";

/** Every house group, with the choices that make it differ from its neighbours: a mirrored plan and a roof colour. */
const HOUSE_GROUPS: HouseGroup[] = plotsOfUse("houseGroup").map((plot) => ({
  site: plot.site,
  isMirrored: random() < 0.5,
  roofColour: pickRoofColour(),
}));

export const HOUSE_GROUP_SITES = HOUSE_GROUPS.map((group) => group.site);

/** Moves an item from the house-group plan into the town, mirroring the plan from left to right where the group is mirrored. */
function placeInGroup(item: { x: number; z: number }, group: HouseGroup) {
  const x = group.isMirrored ? -item.x : item.x;
  return placeInSite({ x, z: item.z }, group.site);
}

function roofColourIn(group: HouseGroup, use: string) {
  if (use === "commonHouse") return COMMON_HOUSE_ROOF_COLOUR;
  return random() < SHARED_ROOF_SHARE ? group.roofColour : pickRoofColour();
}

/** For each building of the house-group plan, where it stands in every house group and its roof colour there. */
export const HOUSE_GROUP_BUILDING_SITES: InstanceSite[][] =
  HOUSE_GROUP_PLAN.map((building) =>
    HOUSE_GROUPS.map((group) => ({
      ...placeInGroup(building, group),
      color: roofColourIn(group, building.use),
    })),
  );

export const HOMEGARDEN_TREE_SITES = HOUSE_GROUPS.flatMap((group) =>
  HOMEGARDEN_TREES.filter(() => random() < TREE_SHARE).map(([x, z]) =>
    treeAt(placeInGroup({ x, z }, group), random, [2, 3.1]),
  ),
);
