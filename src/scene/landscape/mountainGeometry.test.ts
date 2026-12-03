import { describe, expect, it } from "vitest";
import { terrainHeightAt } from "../../layout/siteGeography";
import { createMountainGeometry } from "./mountainGeometry";

function vertexMismatches(spacing: number) {
  const positions = createMountainGeometry(spacing).attributes.position!;
  const mismatches = [];
  for (let index = 0; index < positions.count; index++) {
    const expected = terrainHeightAt(
      positions.getX(index),
      positions.getZ(index),
    );
    if (positions.getY(index) !== Math.fround(expected)) mismatches.push(index);
  }
  return mismatches;
}

describe("createMountainGeometry", () => {
  it("raises every vertex to the terrain's height", () => {
    expect(vertexMismatches(500)).toEqual([]);
  });

  it("gives every vertex a colour", () => {
    const geometry = createMountainGeometry(500);
    expect(geometry.attributes.color!.count).toBe(
      geometry.attributes.position!.count,
    );
  });
});
