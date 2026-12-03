import { describe, expect, it } from "vitest";
import { residentsHoused } from "./residentsHoused";
import type { Building } from "../../layout/Building";

const CLUSTER_HOUSE = {
  x: 0,
  z: 0,
  width: 20,
  depth: 10,
  storeys: 2,
  use: "home",
} satisfies Building;

describe("residentsHoused", () => {
  it("divides home floor area by the space each person uses", () => {
    expect(residentsHoused([CLUSTER_HOUSE], 40)).toBe(10);
  });

  it("counts common houses as living space", () => {
    const commonHouse = { ...CLUSTER_HOUSE, use: "commonHouse" } as const;
    expect(residentsHoused([CLUSTER_HOUSE, commonHouse], 40)).toBe(20);
  });

  it("ignores neighbourhood buildings", () => {
    const hall = { ...CLUSTER_HOUSE, use: "hall" } as const;
    expect(residentsHoused([CLUSTER_HOUSE, hall], 40)).toBe(10);
  });
});
