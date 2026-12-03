import { describe, expect, it } from "vitest";
import {
  createSandBarGeometry,
  riverBendSandBars,
  riverMouthSandBars,
  riverSandBars,
} from "./riverSandBars";
import {
  RIVER_MOUTH_Z,
  RIVER_TOWN_REACH,
  riverCentreLine,
} from "./riverCourse";

const [TOWN_NORTH_Z, TOWN_SOUTH_Z] = RIVER_TOWN_REACH;

/** Returns the index of the centre-line point nearest to a point. */
function nearestIndex(centreLine: [number, number][], x: number, z: number) {
  const distances = centreLine.map(([pointX, pointZ]) =>
    Math.hypot(pointX - x, pointZ - z),
  );
  return distances.indexOf(Math.min(...distances));
}

/** Tells whether a bar lies on the same side of the river as the middle of a chord across its bend, which is the bend's inside. */
function isInsideBend(bar: { x: number; z: number }) {
  const centreLine = riverCentreLine();
  const index = nearestIndex(centreLine, bar.x, bar.z);
  const [x, z] = centreLine[index]!;
  const [beforeX, beforeZ] = centreLine[index - 20]!;
  const [afterX, afterZ] = centreLine[index + 20]!;
  const chordMiddle = [(beforeX + afterX) / 2, (beforeZ + afterZ) / 2];
  return (
    (bar.x - x) * (chordMiddle[0]! - x) + (bar.z - z) * (chordMiddle[1]! - z) >
    0
  );
}

describe("riverBendSandBars", () => {
  it("places at least three bars", () => {
    expect(riverBendSandBars().length).toBeGreaterThanOrEqual(3);
  });

  it("places no more than seven bars", () => {
    expect(riverBendSandBars().length).toBeLessThanOrEqual(7);
  });

  it("keeps away from the town's reach of the river", () => {
    expect(
      riverBendSandBars().some(
        ({ z }) => z >= TOWN_NORTH_Z - 30 && z <= TOWN_SOUTH_Z,
      ),
    ).toBe(false);
  });

  it("lays every bar on the inside of a bend", () => {
    expect(riverBendSandBars().every(isInsideBend)).toBe(true);
  });
});

describe("riverMouthSandBars", () => {
  it("places both bars within 50 m of where the river leaves its delta", () => {
    const [mouthX] = riverCentreLine().at(-1)!;
    expect(
      riverMouthSandBars().every(
        ({ x, z }) => Math.hypot(x - mouthX, z - RIVER_MOUTH_Z) < 50,
      ),
    ).toBe(true);
  });

  it("lays one bar out in the lake beyond the river's end", () => {
    const riverEndZ = riverCentreLine().at(-1)![1];
    expect(
      riverMouthSandBars().some(({ z, width }) => z - width / 2 > riverEndZ),
    ).toBe(true);
  });
});

describe("createSandBarGeometry", () => {
  it("faces up", () => {
    const geometry = createSandBarGeometry(riverSandBars());
    expect(geometry.attributes.normal!.getY(0)).toBeCloseTo(1);
  });
});
