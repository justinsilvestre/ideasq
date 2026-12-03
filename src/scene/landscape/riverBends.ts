import { ribbonOutline } from "../../layout/ribbonOutline";

/** A point on the river's centre line, the unit vector square to the flow there, and which way along it the river turns. */
export type RiverPointFrame = {
  point: [number, number];
  across: [number, number];
  /** 1 or -1 for a bend toward `across` or away from it, and 0 on a straight reach. */
  turn: number;
  /** How sharply the river turns here, in radians per metre. */
  curvature: number;
};

/**
 * Returns, for each point of a centre line, the direction square to the flow and the bend there.
 * `reach` is how many points either side are compared to judge the bend.
 */
export function riverPointFrames(
  centreLine: [number, number][],
  reach: number,
) {
  const outline = ribbonOutline(centreLine, 2);
  return centreLine.map((point, index): RiverPointFrame => {
    const [leftX, leftZ] = outline[index]!.left;
    const across: [number, number] = [point[0] - leftX, point[1] - leftZ];
    const before = centreLine[Math.max(index - reach, 0)]!;
    const after = centreLine[Math.min(index + reach, centreLine.length - 1)]!;
    const chordMiddle = [
      (before[0] + after[0]) / 2,
      (before[1] + after[1]) / 2,
    ];
    const sag =
      (chordMiddle[0]! - point[0]) * across[0] +
      (chordMiddle[1]! - point[1]) * across[1];
    const halfChord =
      Math.hypot(after[0] - before[0], after[1] - before[1]) / 2;
    return {
      point,
      across,
      turn: Math.sign(sag),
      curvature: halfChord ? (2 * Math.abs(sag)) / (halfChord * halfChord) : 0,
    };
  });
}
