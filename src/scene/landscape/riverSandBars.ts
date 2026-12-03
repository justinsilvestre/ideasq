import { BufferGeometry, Color, Float32BufferAttribute } from "three";
import { createSeededRandom, randomBetween } from "../../createSeededRandom";
import { riverPointFrames } from "./riverBends";
import { RIVER_TOWN_REACH, riverCentreLine, riverWidthAt } from "./riverCourse";
import { waterSurfaceHeights } from "./riverGeometry";
import { SAND_BAR_COLOUR } from "./waterColour";

/** A sand bar, as its middle, its height, its size in metres, and the direction of its length as an angle from the x axis. */
export type SandBar = {
  x: number;
  z: number;
  y: number;
  length: number;
  width: number;
  angle: number;
};

const MAX_BAR_COUNT = 7;
const MIN_BAR_SPACING_M = 250;
/** How many centre-line points either side are compared when judging a bend, and searched for the sharpest point of one. */
const BEND_REACH = 8;
const RISE_ABOVE_WATER_M = 0.25;
/** Where a bar's middle lies across the river, as a share of the half-width from the centre toward the inside of the bend. */
const INSIDE_SHARE = 0.6;
const RIM_POINT_COUNT = 12;
/** How far upstream of the town's reach of the river the bars stop, so that none reaches into it. */
const TOWN_CLEARANCE_M = 40;

/** Returns sand bars on the inside of the river's sharpest bends, away from the town. */
export function riverBendSandBars() {
  const random = createSeededRandom(8117);
  const centreLine = riverCentreLine();
  const heights = waterSurfaceHeights(centreLine);
  const frames = riverPointFrames(centreLine, BEND_REACH);
  const bendIndices = frames
    .map((frame, index) => ({ frame, index }))
    .filter(
      ({ frame }) => frame.point[1] < RIVER_TOWN_REACH[0] - TOWN_CLEARANCE_M,
    )
    .filter(({ frame, index }) =>
      frames
        .slice(Math.max(index - BEND_REACH, 0), index + BEND_REACH + 1)
        .every((other) => other.curvature <= frame.curvature),
    )
    .sort((a, b) => b.frame.curvature - a.frame.curvature)
    .map(({ index }) => index);
  const chosen: number[] = [];
  for (const index of bendIndices) {
    const [x, z] = centreLine[index]!;
    const isFarFromOthers = chosen.every((other) => {
      const [otherX, otherZ] = centreLine[other]!;
      return Math.hypot(x - otherX, z - otherZ) >= MIN_BAR_SPACING_M;
    });
    if (isFarFromOthers && chosen.length < MAX_BAR_COUNT) chosen.push(index);
  }
  return chosen.map((index): SandBar => {
    const { point, across, turn } = frames[index]!;
    const offset = INSIDE_SHARE * (riverWidthAt(point[1]) / 2) * turn;
    const nearbyHeights = heights.slice(Math.max(index - 4, 0), index + 5);
    return {
      x: point[0] + across[0] * offset,
      z: point[1] + across[1] * offset,
      y: Math.max(...nearbyHeights) + RISE_ABOVE_WATER_M,
      length: randomBetween(random, 30, 50),
      width: randomBetween(random, 8, 11),
      angle: Math.atan2(-across[0], across[1]),
    };
  });
}

/** Builds flat oval sand bars as one surface, lighter in the middle than at the rim. */
export function createSandBarGeometry(bars: SandBar[]) {
  const middleColour = new Color(SAND_BAR_COLOUR);
  const rimColour = middleColour.clone().multiplyScalar(0.9);
  const positions: number[] = [];
  const colours: number[] = [];
  for (const bar of bars) {
    const rim = rimPoints(bar);
    rim.forEach((point, index) => {
      const next = rim[(index + 1) % rim.length]!;
      positions.push(bar.x, bar.y, bar.z, ...next, ...point);
      colours.push(
        ...middleColour.toArray(),
        ...rimColour.toArray(),
        ...rimColour.toArray(),
      );
    });
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("color", new Float32BufferAttribute(colours, 3));
  geometry.computeVertexNormals();
  return geometry;
}

function rimPoints({ x, z, y, length, width, angle }: SandBar) {
  return Array.from({ length: RIM_POINT_COUNT }, (_, index) => {
    const around = (2 * Math.PI * index) / RIM_POINT_COUNT;
    const along = (Math.cos(around) * length) / 2;
    const side = (Math.sin(around) * width) / 2;
    return [
      x + along * Math.cos(angle) - side * Math.sin(angle),
      y,
      z + along * Math.sin(angle) + side * Math.cos(angle),
    ] as const;
  });
}
