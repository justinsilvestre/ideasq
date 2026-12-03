import { describe, expect, it } from "vitest";
import { distanceToLabel, isWithinRange, LABEL_RANGES } from "./labelRanges";

/** Roughly where the opening view's camera stands, about 1.4 km from the centre. */
const FAR_CAMERA = { x: 250, y: 650, z: 1250 };

describe("isWithinRange", () => {
  it("includes the near end of the range", () => {
    expect(isWithinRange({ from: 100, to: 200 }, 100)).toBe(true);
  });

  it("excludes the far end of the range", () => {
    expect(isWithinRange({ from: 100, to: 200 }, 200)).toBe(false);
  });

  it("excludes distances nearer than the range", () => {
    expect(isWithinRange({ from: 100, to: 200 }, 50)).toBe(false);
  });
});

describe("distanceToLabel", () => {
  it("measures from the camera to the ground beneath the label", () => {
    expect(distanceToLabel({ x: 3, y: 0, z: 4 }, { x: 0, z: 0 })).toBe(5);
  });

  it("counts the camera's height", () => {
    expect(distanceToLabel({ x: 0, y: 12, z: 5 }, { x: 0, z: 0 })).toBe(13);
  });
});

describe("LABEL_RANGES", () => {
  it("shows structure labels from far away", () => {
    expect(isWithinRange(LABEL_RANGES.structure, 5000)).toBe(true);
  });

  it("hands the central square's name over to the detailed names where they appear", () => {
    expect(LABEL_RANGES.standIn.from).toBe(LABEL_RANGES.detail.to);
  });

  it("shows place labels farther out than detailed ones", () => {
    expect(LABEL_RANGES.place.to).toBeGreaterThan(LABEL_RANGES.detail.to);
  });

  describe("from a camera as far out as the opening view", () => {
    const distanceToCentre = distanceToLabel(FAR_CAMERA, { x: 0, z: 0 });

    it("hides place labels at the centre", () => {
      expect(isWithinRange(LABEL_RANGES.place, distanceToCentre)).toBe(false);
    });

    it("hides place labels at the near edge of the town", () => {
      const nearEdge = distanceToLabel(FAR_CAMERA, { x: 250, z: 470 });
      expect(isWithinRange(LABEL_RANGES.place, nearEdge)).toBe(false);
    });
  });
});
