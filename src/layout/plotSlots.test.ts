import { describe, expect, it } from "vitest";
import { plotSlotsInSector, ringRadii, slotCountInRing } from "./plotSlots";

const TENTH_OF_A_TURN = (2 * Math.PI) / 10;

describe("ringRadii", () => {
  it("leaves a lane between the outermost ring and the town edge", () => {
    expect(ringRadii(190, 470)[0]).toBe(439);
  });

  it("steps inward by a plot's depth plus a lane", () => {
    expect(ringRadii(190, 470)[1]).toBe(383);
  });

  it("keeps every plot outside the inner limit", () => {
    expect(ringRadii(190, 470).at(-1)).toBe(215);
  });
});

describe("slotCountInRing", () => {
  it("fits more plots on outer rings", () => {
    expect(slotCountInRing(439, TENTH_OF_A_TURN)).toBe(4);
  });

  it("fits a single plot near the centre", () => {
    expect(slotCountInRing(215, TENTH_OF_A_TURN)).toBe(1);
  });
});

describe("plotSlotsInSector", () => {
  it("returns a slot for every plot that fits", () => {
    const radii = ringRadii(190, 470);
    expect(plotSlotsInSector(0, TENTH_OF_A_TURN, radii)).toHaveLength(12);
  });

  it("lists the innermost ring first", () => {
    const radii = ringRadii(190, 470);
    expect(plotSlotsInSector(0, TENTH_OF_A_TURN, radii)[0]?.x).toBeCloseTo(215);
  });

  it("centres a ring's plots on the sector's bisector", () => {
    const slots = plotSlotsInSector(0, TENTH_OF_A_TURN, [383]);
    expect(slots[1]?.z).toBeCloseTo(0);
  });

  it("keeps every plot corner clear of a main path along the sector's edges", () => {
    const halfAngle = TENTH_OF_A_TURN / 2;
    const slots = plotSlotsInSector(0, TENTH_OF_A_TURN, ringRadii(190, 470));
    const corners = slots.flatMap(({ x, z }) =>
      [-30, 30].map((offset) => ({ x: x - 25, z: z + offset })),
    );
    const clearances = corners.map(
      ({ x, z }) =>
        Math.hypot(x, z) * Math.sin(halfAngle - Math.abs(Math.atan2(z, x))),
    );
    expect(Math.min(...clearances)).toBeGreaterThanOrEqual(5);
  });
});
