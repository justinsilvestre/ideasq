import { describe, expect, it } from "vitest";
import { isWoodedAt } from "./forestCover";
import { forestTreeSites, isForestEdge } from "./forestTreeSites";

const sites = forestTreeSites(5);

describe("forestTreeSites", () => {
  it("draws trees only where forest or woods grow", () => {
    expect(sites.filter(({ x, z }) => !isWoodedAt(x, z))).toEqual([]);
  });

  it("draws most trees along the forests' edges", () => {
    const onEdges = sites.filter(({ x, z }) => isForestEdge(x, z, 40));
    expect(onEdges.length / sites.length).toBeGreaterThan(0.6);
  });

  it("places the trees in the same spots for the same seed", () => {
    expect(forestTreeSites(5).slice(0, 20)).toEqual(sites.slice(0, 20));
  });
});
