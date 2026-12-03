type PlanPoint = [number, number];

/**
 * Returns a path with its corners rounded, by cutting each corner `rounds` times.
 * The first and last points stay where they are.
 */
export function smoothPath(points: PlanPoint[], rounds: number) {
  let smoothed = points;
  for (let round = 0; round < rounds; round++) smoothed = cutCorners(smoothed);
  return smoothed;
}

/** Replaces every segment with the points a quarter and three quarters of the way along it. */
function cutCorners(points: PlanPoint[]): PlanPoint[] {
  const first = points[0];
  const last = points.at(-1);
  if (!first || !last) return points;
  const cut = points.slice(1).flatMap(([x2, z2], index): PlanPoint[] => {
    const [x1, z1] = points[index]!;
    return [
      [0.75 * x1 + 0.25 * x2, 0.75 * z1 + 0.25 * z2],
      [0.25 * x1 + 0.75 * x2, 0.25 * z1 + 0.75 * z2],
    ];
  });
  return [first, ...cut, last];
}
