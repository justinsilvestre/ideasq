import { describe, expect, it } from "vitest";
import { pointAtAngle } from "../layout/polarPlacement";
import { GREENWAY_ANGLES, MAIN_PATH_ANGLES } from "../layout/radialRoutes";
import { residualParkKindAt } from "./residualParkKindAt";

describe("residualParkKindAt", () => {
  it("calls ground just off an avenue a verge", () => {
    const point = pointAtAngle((MAIN_PATH_ANGLES[0] ?? 0) + 0.02, 380);
    expect(residualParkKindAt(point)).toBe("avenueVerge");
  });

  it("calls ground just off a greenway's centre line part of the greenway", () => {
    const point = pointAtAngle((GREENWAY_ANGLES[0] ?? 0) + 0.02, 380);
    expect(residualParkKindAt(point)).toBe("greenway");
  });
});
