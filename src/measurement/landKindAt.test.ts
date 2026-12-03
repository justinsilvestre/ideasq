import { describe, expect, it } from "vitest";
import { pointAtAngle } from "../layout/polarPlacement";
import { MAIN_PATH_ANGLES } from "../layout/radialRoutes";
import { plotsOfUse } from "../layout/neighbourhoodSites";
import { landKindAt } from "./landKindAt";

const AVENUE = MAIN_PATH_ANGLES[0] ?? 0;

describe("landKindAt", () => {
  it("finds the House of Spirits at the centre", () => {
    expect(landKindAt({ x: 0, z: 0 })).toBe("civic");
  });

  it("finds a street on an avenue", () => {
    expect(landKindAt(pointAtAngle(AVENUE, 400))).toBe("street");
  });

  it("finds a home in the middle of a house group's plot", () => {
    const plot = plotsOfUse("houseGroup")[0]?.site ?? { x: 0, z: 0 };
    expect(landKindAt(plot)).toBe("home");
  });

  it("finds nothing beyond the town's edge", () => {
    expect(landKindAt({ x: 480, z: 0 })).toBeUndefined();
  });
});
