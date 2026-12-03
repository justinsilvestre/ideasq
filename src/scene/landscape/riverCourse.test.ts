import { describe, expect, it } from "vitest";
import { riverXAt, SHORE_Z } from "../../layout/siteGeography";
import { RIVER_DELTA_TIP_X } from "./lakePlannedShore";
import { pastureOutline } from "./pastureLayout";
import {
  RIVER_MOUTH_Z,
  RIVER_TOWN_REACH,
  riverCentreLine,
  riverWidthAt,
} from "./riverCourse";

const [TOWN_NORTH_Z, TOWN_SOUTH_Z] = RIVER_TOWN_REACH;

function zsBetween(from: number, to: number, step = 5) {
  const count = Math.floor((to - from) / step) + 1;
  return Array.from({ length: count }, (_, index) => from + index * step);
}

const PASTURE_SOUTH_Z = SHORE_Z - 20;

type PlanPoint = [number, number];

function distanceToSegment(
  [x, z]: PlanPoint,
  [x1, z1]: PlanPoint,
  [x2, z2]: PlanPoint,
) {
  const lengthSquared = (x2 - x1) ** 2 + (z2 - z1) ** 2;
  const along = Math.min(
    Math.max(((x - x1) * (x2 - x1) + (z - z1) * (z2 - z1)) / lengthSquared, 0),
    1,
  );
  return Math.hypot(x - (x1 + along * (x2 - x1)), z - (z1 + along * (z2 - z1)));
}

function largestSwing(points: [number, number][]) {
  return Math.max(...points.map(([x, z]) => Math.abs(x - riverXAt(z))));
}

describe("riverCentreLine", () => {
  it("keeps within 6 m of the planned line past the town", () => {
    const townPoints = riverCentreLine().filter(
      ([, z]) => z >= TOWN_NORTH_Z && z <= TOWN_SOUTH_Z,
    );
    expect(largestSwing(townPoints)).toBeLessThanOrEqual(6);
  });

  it("swings at least 25 m off the planned line in the mountain valley", () => {
    const valleyPoints = riverCentreLine().filter(([, z]) => z < -1200);
    expect(largestSwing(valleyPoints)).toBeGreaterThan(25);
  });

  it("swings no more than 40 m off the planned line upstream of the delta", () => {
    const points = riverCentreLine().filter(([, z]) => z <= TOWN_SOUTH_Z);
    expect(largestSwing(points)).toBeLessThanOrEqual(40);
  });

  it("places its points no more than 10 m apart", () => {
    const points = riverCentreLine();
    const gaps = points
      .slice(1)
      .map(([x, z], index) =>
        Math.hypot(x - points[index]![0], z - points[index]![1]),
      );
    expect(Math.max(...gaps)).toBeLessThanOrEqual(10);
  });

  describe("across the delta", () => {
    const deltaPoints = () =>
      riverCentreLine().filter(
        ([, z]) => z > TOWN_SOUTH_Z && z <= RIVER_MOUTH_Z,
      );

    it("leaves the delta within 10 m of its tip", () => {
      const [x] = deltaPoints().at(-1)!;
      expect(Math.abs(x - RIVER_DELTA_TIP_X)).toBeLessThan(10);
    });

    it("drifts at least 20 m west of a straight line to the tip", () => {
      const [startX, startZ] = deltaPoints()[0]!;
      const [endX, endZ] = deltaPoints().at(-1)!;
      const drifts = deltaPoints().map(
        ([x, z]) =>
          x - (startX + ((z - startZ) * (endX - startX)) / (endZ - startZ)),
      );
      expect(Math.min(...drifts)).toBeLessThan(-20);
    });

    it("keeps at least 40 m from the pasture's fence", () => {
      const fence = pastureOutline();
      const distances = deltaPoints().map((point) =>
        Math.min(
          ...fence.map((corner, index) =>
            distanceToSegment(
              point,
              corner,
              fence[(index + 1) % fence.length]!,
            ),
          ),
        ),
      );
      expect(Math.min(...distances)).toBeGreaterThanOrEqual(40);
    });

    it("keeps at least 60 m from the pasture's fence once past its southern edge", () => {
      const fence = pastureOutline();
      const distances = deltaPoints()
        .filter(([, z]) => z >= PASTURE_SOUTH_Z + 25)
        .map((point) =>
          Math.min(
            ...fence.map((corner, index) =>
              distanceToSegment(
                point,
                corner,
                fence[(index + 1) % fence.length]!,
              ),
            ),
          ),
        );
      expect(Math.min(...distances)).toBeGreaterThanOrEqual(60);
    });
  });
});

describe("riverWidthAt", () => {
  describe("past the town", () => {
    const widths = zsBetween(TOWN_NORTH_Z, TOWN_SOUTH_Z).map(riverWidthAt);

    it("is at least 24 m wide", () => {
      expect(Math.min(...widths)).toBeGreaterThanOrEqual(24);
    });

    it("is at most 36 m wide", () => {
      expect(Math.max(...widths)).toBeLessThanOrEqual(36);
    });
  });

  describe("in the mountain valley", () => {
    const widths = zsBetween(-4600, -1200).map(riverWidthAt);

    it("is at least 18 m wide", () => {
      expect(Math.min(...widths)).toBeGreaterThanOrEqual(18);
    });

    it("is at most 40 m wide", () => {
      expect(Math.max(...widths)).toBeLessThanOrEqual(40);
    });

    it("varies by at least 12 m", () => {
      expect(Math.max(...widths) - Math.min(...widths)).toBeGreaterThan(12);
    });
  });

  it("flares to 70 m where it leaves the delta", () => {
    expect(riverWidthAt(RIVER_MOUTH_Z)).toBe(70);
  });

  it("flares only in the last 40 m before the lake", () => {
    expect(riverWidthAt(RIVER_MOUTH_Z - 41)).toBeLessThanOrEqual(36);
  });
});
