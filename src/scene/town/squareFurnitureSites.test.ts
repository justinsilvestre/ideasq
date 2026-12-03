import { describe, expect, it } from "vitest";
import { pointAtAngle } from "../../layout/polarPlacement";
import { MAIN_PATH_ANGLES } from "../../layout/radialRoutes";
import {
  isOpenSquareSpot,
  ringSites,
  SQUARE_BENCH_SITES,
  SQUARE_LAMP_SITES,
  SQUARE_SHADE_TREE_SITES,
} from "./squareFurnitureSites";

describe("isOpenSquareSpot", () => {
  it("accepts a spot on the square's east side", () => {
    expect(isOpenSquareSpot({ x: 60, z: 0 })).toBe(true);
  });

  it("rejects a spot on the stone ring around the House of Spirits", () => {
    expect(isOpenSquareSpot({ x: -33, z: 0 })).toBe(false);
  });

  it("rejects a spot on an avenue's axis", () => {
    expect(isOpenSquareSpot(pointAtAngle(MAIN_PATH_ANGLES[0]!, 60))).toBe(
      false,
    );
  });

  it("rejects a spot on the walk to the lake", () => {
    expect(isOpenSquareSpot({ x: 0, z: 70 })).toBe(false);
  });

  it("rejects a spot in the opening to the gathering ground", () => {
    expect(isOpenSquareSpot(pointAtAngle(Math.PI / 2 + 0.4, 70))).toBe(false);
  });

  it("rejects a spot on the parliament's forecourt", () => {
    expect(isOpenSquareSpot({ x: 12, z: -42 })).toBe(false);
  });

  it("rejects a spot beside the parliament's wings", () => {
    expect(isOpenSquareSpot({ x: 20, z: -56 })).toBe(false);
  });

  it("rejects a spot beyond the edge of the square", () => {
    expect(isOpenSquareSpot({ x: 85, z: 0 })).toBe(false);
  });
});

describe("ringSites", () => {
  it("fits as many sites around the ring as the spacing allows", () => {
    expect(ringSites(50, 10)).toHaveLength(31);
  });

  it("puts every site at the ring's radius", () => {
    expect(
      ringSites(50, 10).every(
        (site) => Math.abs(Math.hypot(site.x, site.z) - 50) < 1e-9,
      ),
    ).toBe(true);
  });

  it("moves the first site along the ring by the given share of a step", () => {
    const [first] = ringSites(50, 10, 0.5);
    expect(Math.atan2(first!.z, first!.x)).toBeCloseTo(Math.PI / 31);
  });
});

describe.each([
  ["SQUARE_LAMP_SITES", SQUARE_LAMP_SITES],
  ["SQUARE_BENCH_SITES", SQUARE_BENCH_SITES],
  ["SQUARE_SHADE_TREE_SITES", SQUARE_SHADE_TREE_SITES],
])("%s", (_, sites) => {
  it("stand only on open spots", () => {
    expect(sites.filter((site) => !isOpenSquareSpot(site))).toEqual([]);
  });

  it("are numerous enough to read as rings", () => {
    expect(sites.length).toBeGreaterThan(8);
  });
});
