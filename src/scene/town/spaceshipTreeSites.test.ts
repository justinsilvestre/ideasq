import { describe, expect, it } from "vitest";
import { placeInSite } from "../../layout/polarPlacement";
import {
  SPACESHIP_HULL,
  SPACESHIP_PLAZA_RADIUS_M,
} from "../../layout/spaceshipSize";
import { SPACESHIP_SITES } from "../../layout/townPlacements";
import { SPACESHIP_TREE_SITES } from "./spaceshipTreeSites";

describe("SPACESHIP_TREE_SITES", () => {
  it("leave the way from the town to each entrance open", () => {
    const plazaFronts = SPACESHIP_SITES.map((site) =>
      placeInSite({ x: 0, z: SPACESHIP_PLAZA_RADIUS_M }, site),
    );
    const gaps = SPACESHIP_TREE_SITES.flatMap((tree) =>
      plazaFronts.map((front) =>
        Math.hypot(tree.x - front.x, tree.z - front.z),
      ),
    );
    expect(Math.min(...gaps)).toBeGreaterThan(15);
  });

  it("stand outside every hull", () => {
    const gaps = SPACESHIP_TREE_SITES.flatMap((tree) =>
      SPACESHIP_SITES.map((site) =>
        Math.hypot(tree.x - site.x, tree.z - site.z),
      ),
    );
    expect(Math.min(...gaps)).toBeGreaterThan(SPACESHIP_HULL.diameter / 2);
  });
});
