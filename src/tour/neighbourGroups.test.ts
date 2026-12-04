import { describe, expect, it } from "vitest";
import { groupNearest, neighbourGroups } from "./neighbourGroups";

const BUILDING = { x: 0, z: 0, width: 20, depth: 10, rotation: 0, height: 8 };

describe("neighbourGroups", () => {
  it("puts buildings standing close together in one group", () => {
    const pair = [BUILDING, { ...BUILDING, x: 30 }];
    expect(neighbourGroups(pair)).toEqual([pair]);
  });

  it("puts buildings spread across the town in groups of their own, southmost first", () => {
    const north = { ...BUILDING, z: -300 };
    const south = { ...BUILDING, z: 300 };
    expect(neighbourGroups([north, south])).toEqual([[south], [north]]);
  });

  it("groups a building with the one beside it", () => {
    const store = { ...BUILDING, z: 300 };
    const workshop = { ...BUILDING, x: 25, z: 300 };
    expect(
      neighbourGroups([{ ...BUILDING, z: -300 }, store, workshop])[0],
    ).toEqual([store, workshop]);
  });

  it("groups neighbours linked one to the next", () => {
    const row = [0, 40, 80].map((x) => ({ ...BUILDING, x }));
    expect(neighbourGroups(row)).toEqual([row]);
  });
});

describe("groupNearest", () => {
  it("finds the group with the building nearest a point", () => {
    const groups = [[{ ...BUILDING, z: 300 }], [{ ...BUILDING, z: -300 }]];
    expect(groupNearest(groups, 10, -280)).toBe(1);
  });
});
