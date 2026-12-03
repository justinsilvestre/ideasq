import { describe, expect, it } from "vitest";
import { framedFootprints } from "./framedFootprints";

const BUILDING = { x: 0, z: 0, width: 20, depth: 10, rotation: 0, height: 8 };

describe("framedFootprints", () => {
  it("frames every building standing close together", () => {
    const pair = [BUILDING, { ...BUILDING, x: 30 }];
    expect(framedFootprints(pair)).toEqual(pair);
  });

  it("frames only the southmost of buildings spread across the town", () => {
    const south = { ...BUILDING, z: 300 };
    expect(
      framedFootprints([
        { ...BUILDING, z: -300 },
        south,
        { ...BUILDING, x: 300 },
      ]),
    ).toEqual([south]);
  });

  it("frames a building together with the one beside it", () => {
    const store = { ...BUILDING, z: 300 };
    const workshop = { ...BUILDING, x: 25, z: 300 };
    expect(
      framedFootprints([{ ...BUILDING, z: -300 }, store, workshop]),
    ).toEqual([store, workshop]);
  });

  it("frames a group of neighbours linked one to the next", () => {
    const row = [0, 40, 80].map((x) => ({ ...BUILDING, x }));
    expect(framedFootprints(row)).toEqual(row);
  });
});
