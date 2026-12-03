import { createSeededRandom, randomBetween } from "../../createSeededRandom";
import { plotsOfUse } from "../../layout/neighbourhoodSites";
import { greenwaySetback, PLOT_ROWS, rowPlotSize } from "../../layout/plotRows";
import { placeInSite } from "../../layout/polarPlacement";
import { GREENWAY_ANGLES } from "../../layout/radialRoutes";
import { RING_BOULEVARD } from "../../layout/ringBoulevard";
import { SECTOR_ANGLE } from "../../layout/sectorPlots";
import { GATHERING_GROUND } from "../../layout/townPlacements";
import { TOWN_RADIUS_M } from "../../layout/townDimensions";
import { besideRadial, steps, treeAt } from "./treeAt";

const random = createSeededRandom(404);

/** How many trees stand on each side of a greenway beside each row of plots. The first row leaves no room for any. */
const TREES_PER_ROW_SIDE = [0, 5, 10, 7];

/** Trees keep this far from the path down the greenway's middle, and from the plots at its edge. */
const TREE_MARGIN_M = 4;

/** Returns a tree at a random spot in the part of a greenway beside one row of plots. */
function greenwayTree(angle: number, rowIndex: number, side: number) {
  const row = PLOT_ROWS[rowIndex]!;
  const { radial } = rowPlotSize(row);
  const radius = randomBetween(random, 3, radial - 3) + row.innerRadius;
  const reach = greenwaySetback(row, SECTOR_ANGLE) - TREE_MARGIN_M;
  const offset = side * randomBetween(random, TREE_MARGIN_M, reach);
  return treeAt(besideRadial(angle, radius, offset), random);
}

/** Trees scattered through the greenways, which are widest beside the outer rows of plots. */
export const GREENWAY_TREE_SITES = GREENWAY_ANGLES.flatMap((angle) =>
  TREES_PER_ROW_SIDE.flatMap((count, rowIndex) =>
    [-1, 1].flatMap((side) =>
      Array.from({ length: count }, () => greenwayTree(angle, rowIndex, side)),
    ),
  ),
);

const SOUTH = Math.PI / 2;
const isOffBoulevard = (radius: number) =>
  radius < RING_BOULEVARD.innerRadius - 3 ||
  radius > RING_BOULEVARD.outerRadius + 3;

/** Two rows of trees line the path from the gathering ground to the lake. */
export const LAKE_WALK_TREE_SITES = steps(
  GATHERING_GROUND.outerRadius + 8,
  TOWN_RADIUS_M + 28,
  14,
)
  .filter(isOffBoulevard)
  .flatMap((radius) =>
    [-5.6, 5.6].map((offset) =>
      treeAt(besideRadial(SOUTH, radius, offset), random, [2.3, 2.7]),
    ),
  );

/** Trees around the edge of a pocket green, in the plot's own coordinates, leaving its middle open for play. */
const POCKET_GREEN_TREES = [
  [-24, -19],
  [-10, -20],
  [6, -19],
  [22, -18],
  [25, -2],
  [23, 15],
  [-25, 2],
  [-22, 18],
  [-6, 20],
] satisfies [number, number][];

export const POCKET_GREEN_TREE_SITES = plotsOfUse("pocketGreen").flatMap(
  (plot) =>
    POCKET_GREEN_TREES.map(([x, z]) =>
      treeAt(placeInSite({ x, z }, plot.site), random, [2.6, 3.6]),
    ),
);
