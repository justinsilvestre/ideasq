import { describe, expect, it } from "vitest";
import {
  pointAtAngle,
  placeInSite,
  rotationFacingCentre,
} from "./polarPlacement";

describe("pointAtAngle", () => {
  it("measures zero along the positive x-axis", () => {
    expect(pointAtAngle(0, 10)).toEqual({ x: 10, z: 0 });
  });

  it("turns toward positive z", () => {
    expect(pointAtAngle(Math.PI / 2, 10).z).toBeCloseTo(10);
  });
});

describe("rotationFacingCentre", () => {
  it("turns a site east of the centre so its front faces west", () => {
    const site = { x: 100, z: 0, rotation: rotationFacingCentre(0) };
    expect(placeInSite({ x: 0, z: 10 }, site).x).toBeCloseTo(90);
  });

  it("turns a site south of the centre so its front faces north", () => {
    const site = { x: 0, z: 100, rotation: rotationFacingCentre(Math.PI / 2) };
    expect(placeInSite({ x: 0, z: 10 }, site).z).toBeCloseTo(90);
  });
});

describe("placeInSite", () => {
  it("adds the site's position to an unrotated item", () => {
    const site = { x: 5, z: 7, rotation: 0 };
    expect(placeInSite({ x: 1, z: 2 }, site)).toEqual({
      x: 6,
      z: 9,
      rotation: 0,
    });
  });

  it("adds the site's rotation to the item's", () => {
    const site = { x: 0, z: 0, rotation: 1 };
    expect(placeInSite({ x: 0, z: 0, rotation: 0.5 }, site).rotation).toBe(1.5);
  });
});
