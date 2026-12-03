import { describe, expect, it } from "vitest";
import { MOUNTAIN_FOOT_Z } from "../../layout/siteGeography";
import { createLandGeometry, landHeightAt } from "./landGeometry";
import { lakeShoreZAt } from "./lakeShore";

function createSmallGeometry() {
  return createLandGeometry(
    MOUNTAIN_FOOT_Z + 1000,
    MOUNTAIN_FOOT_Z - 2000,
    500,
  );
}

function vertexMismatches() {
  const positions = createSmallGeometry().attributes.position!;
  const mismatches = [];
  for (let index = 0; index < positions.count; index++) {
    const expected = landHeightAt(positions.getX(index), positions.getZ(index));
    if (positions.getY(index) !== Math.fround(expected)) mismatches.push(index);
  }
  return mismatches;
}

describe("landHeightAt", () => {
  it("lays the lakebed below the water", () => {
    expect(landHeightAt(-2000, lakeShoreZAt(-2000) + 50)).toBeLessThan(-2);
  });
});

describe("createLandGeometry", () => {
  it("raises every vertex to the land's surface", () => {
    expect(vertexMismatches()).toEqual([]);
  });

  it("gives every vertex a colour", () => {
    const geometry = createSmallGeometry();
    expect(geometry.attributes.color!.count).toBe(
      geometry.attributes.position!.count,
    );
  });

  it("tells how far each vertex lies inside the forest", () => {
    const geometry = createSmallGeometry();
    expect(geometry.attributes.woodland!.count).toBe(
      geometry.attributes.position!.count,
    );
  });
});
