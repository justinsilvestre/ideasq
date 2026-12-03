import { describe, expect, it } from "vitest";
import { framingView } from "./framingView";

const BUILDING = { x: 300, z: 0, width: 20, depth: 10, rotation: 0, height: 8 };

const horizontalDistance = (
  [ax, , az]: readonly number[],
  [bx, , bz]: readonly number[],
) => Math.hypot((ax ?? 0) - (bx ?? 0), (az ?? 0) - (bz ?? 0));

describe("framingView", () => {
  it("aims at the middle of the footprints", () => {
    expect(framingView([BUILDING]).target).toEqual([300, 0, 0]);
  });

  it("looks from the side of the town centre for a building away from it", () => {
    const { position } = framingView([BUILDING]);
    expect(position[0]).toBeLessThan(300);
  });

  it("looks from the south at buildings around the town centre", () => {
    const { position } = framingView([
      { ...BUILDING, x: -300 },
      { ...BUILDING, x: 300 },
    ]);
    expect(position[2]).toBeGreaterThan(0);
  });

  it("stands farther back from buildings spread farther apart", () => {
    const near = framingView([BUILDING]);
    const wide = framingView([
      { ...BUILDING, x: -300 },
      { ...BUILDING, x: 300 },
    ]);
    expect(horizontalDistance(wide.position, wide.target)).toBeGreaterThan(
      horizontalDistance(near.position, near.target),
    );
  });

  it("looks down on the buildings from above", () => {
    expect(framingView([BUILDING]).position[1]).toBeGreaterThan(0);
  });
});
