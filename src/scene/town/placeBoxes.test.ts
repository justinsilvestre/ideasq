import { describe, expect, it } from "vitest";
import { CIVIC_PLACEMENTS } from "../../layout/townPlacements";
import { PLACE_BOXES } from "./placeBoxes";
import { placeHitByRay } from "./placeHitByRay";

/** A ray pointing straight down onto the ground at a point, from above every building. */
const downAt = ({ x, z }: { x: number; z: number }) => ({
  origin: [x, 500, z] as const,
  direction: [0, -1, 0] as const,
});

function siteOf(use: string) {
  const placement = CIVIC_PLACEMENTS.find((candidate) => candidate.use === use);
  if (!placement) throw new Error(`No building is placed for ${use}`);
  return placement.site;
}

describe("PLACE_BOXES", () => {
  it("names the hospital when a ray falls on it", () => {
    expect(placeHitByRay(downAt(siteOf("hospital")), PLACE_BOXES)?.name).toBe(
      "Hospital and pharmacy",
    );
  });

  it("names the House of Spirits when a ray falls on the town centre", () => {
    expect(placeHitByRay(downAt({ x: 0, z: 0 }), PLACE_BOXES)?.name).toBe(
      "House of Spirits",
    );
  });

  it("names a distribution centre in every neighbourhood", () => {
    expect(
      PLACE_BOXES.filter((box) => box.name === "Distribution centre"),
    ).toHaveLength(10);
  });

  it("names each of the five spaceships", () => {
    expect(PLACE_BOXES.filter((box) => box.name === "Spaceship")).toHaveLength(
      5,
    );
  });
});
