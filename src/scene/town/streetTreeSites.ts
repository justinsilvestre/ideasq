import { createSeededRandom } from "../../createSeededRandom";
import { NEIGHBOURHOODS } from "../../layout/neighbourhoodSites";
import { pointAtAngle } from "../../layout/polarPlacement";
import { MAIN_PATH_ANGLES } from "../../layout/radialRoutes";
import {
  RING_BOULEVARD,
  siteOnBoulevard,
  STOP_SQUARE_WIDTH_M,
} from "../../layout/ringBoulevard";
import { SECTOR_ANGLE } from "../../layout/sectorPlots";
import { besideRadial, steps, treeAt } from "./treeAt";

const random = createSeededRandom(72);

const TREE_SPACING_M = 13;

/** Distances from the centre of the avenue trees among the town-wide buildings, and their distance from the avenue's middle. */
const CIVIC_AVENUE = { radii: steps(100, 178, TREE_SPACING_M), offset: 6.6 };

/** The same for the avenue trees among the house groups, which stop for the first row of plots and for the ring boulevard. */
const OUTER_AVENUE = {
  radii: [...steps(258, 300, 14), ...steps(346, 463, TREE_SPACING_M)],
  offset: 7.2,
};

/** Two rows of trees line every avenue. */
export const AVENUE_TREE_SITES = MAIN_PATH_ANGLES.flatMap((angle) =>
  [CIVIC_AVENUE, OUTER_AVENUE].flatMap(({ radii, offset }) =>
    radii.flatMap((radius) =>
      [-1, 1].map((side) =>
        treeAt(besideRadial(angle, radius, side * offset), random, [2, 2.6]),
      ),
    ),
  ),
);

/** A row of trees follows the inner edge of the ring boulevard, between the house groups and the tracks. */
const INNER_ROW_RADIUS_M = RING_BOULEVARD.innerRadius + 1.4;

/** The row leaves this much room either side of an avenue or greenway, and opens for each tram-stop square. */
const CROSSING_CLEARANCE_M = 9;

function isClearOfCrossings(angleInSector: number) {
  const fromEdge = Math.min(angleInSector, SECTOR_ANGLE - angleInSector);
  const fromStop = Math.abs(angleInSector - SECTOR_ANGLE / 2);
  return (
    fromEdge * INNER_ROW_RADIUS_M > CROSSING_CLEARANCE_M &&
    fromStop * INNER_ROW_RADIUS_M > STOP_SQUARE_WIDTH_M / 2 + 2
  );
}

const INNER_ROW_SITES = NEIGHBOURHOODS.flatMap(({ bisector }) =>
  steps(0, SECTOR_ANGLE, TREE_SPACING_M / INNER_ROW_RADIUS_M)
    .filter(isClearOfCrossings)
    .map((angleInSector) =>
      treeAt(
        pointAtAngle(
          bisector - SECTOR_ANGLE / 2 + angleInSector,
          INNER_ROW_RADIUS_M,
        ),
        random,
        [1.8, 2.3],
      ),
    ),
);

/** Trees stand in the boulevard's park beyond each neighbourhood centre's buildings, at these distances along it from the stop. */
const PARK_TREES_ALONG_M = [-94, 68, 80, 93];

const PARK_SITES = NEIGHBOURHOODS.flatMap(({ bisector, greenwayDirection }) =>
  PARK_TREES_ALONG_M.flatMap((along) =>
    [324, 333].map((radius) =>
      treeAt(
        siteOnBoulevard(bisector, { along, radius }, greenwayDirection),
        random,
        [2.4, 3.2],
      ),
    ),
  ),
);

export const BOULEVARD_TREE_SITES = [...INNER_ROW_SITES, ...PARK_SITES];
