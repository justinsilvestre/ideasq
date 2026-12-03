import { describe, expect, it } from "vitest";
import { isVergeTreeSpot, RING_VERGE_TREE_SITES } from "./ringVergeTreeSites";

describe("RING_VERGE_TREE_SITES", () => {
  it("keeps every tree clear of buildings and crossing routes", () => {
    expect(
      RING_VERGE_TREE_SITES.filter((site) => !isVergeTreeSpot(site)),
    ).toEqual([]);
  });

  it("plants enough trees for the curves to read as lines", () => {
    expect(RING_VERGE_TREE_SITES.length).toBeGreaterThan(500);
  });
});

describe("isVergeTreeSpot", () => {
  it("rejects a spot on the north avenue", () => {
    expect(isVergeTreeSpot({ x: 0, z: -250 })).toBe(false);
  });
});
