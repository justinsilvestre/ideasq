import { createSeededRandom } from "../../createSeededRandom";
import { placeInSite } from "../../layout/polarPlacement";
import { SPACESHIP_PLAZA_RADIUS_M } from "../../layout/spaceshipSize";
import { SPACESHIP_SITES } from "../../layout/townPlacements";
import { treeAt } from "./treeAt";

const TREES_PER_PLAZA = 18;
const TREE_RING_RADIUS_M = SPACESHIP_PLAZA_RADIUS_M - 3;

/** Leaves this angle either side of each ship's front free of trees, so that the way in from the town stays open. */
const FRONT_OPENING = Math.PI / 7;

/** The round trees ringing each ship's plaza, in town coordinates. */
export const SPACESHIP_TREE_SITES = SPACESHIP_SITES.flatMap((site, index) => {
  const random = createSeededRandom(900 + index);
  return Array.from({ length: TREES_PER_PLAZA }, (_, tree) =>
    lerpAngle(tree / (TREES_PER_PLAZA - 1)),
  ).map((angle) =>
    treeAt(
      placeInSite(
        {
          x: TREE_RING_RADIUS_M * Math.sin(angle),
          z: TREE_RING_RADIUS_M * Math.cos(angle),
        },
        site,
      ),
      random,
      [2.6, 3.6],
    ),
  );
});

/** Returns the angle a share of the way round the ring, from one side of the front opening to the other. */
function lerpAngle(share: number) {
  return FRONT_OPENING + share * (Math.PI * 2 - 2 * FRONT_OPENING);
}
