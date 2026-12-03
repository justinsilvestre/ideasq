type PlanPoint = [number, number];

/**
 * Returns the two edges of a band `width` wide that follows a line through `points`, given as [x, z].
 * At each point the edges stand square to the average direction of the segments meeting there.
 */
export function ribbonOutline(points: PlanPoint[], width: number) {
  return points.map((point, index) => {
    const previous = points[index - 1] ?? point;
    const next = points[index + 1] ?? point;
    const dx = next[0] - previous[0];
    const dz = next[1] - previous[1];
    const length = Math.hypot(dx, dz) || 1;
    const normal: PlanPoint = [
      (-dz / length) * (width / 2),
      (dx / length) * (width / 2),
    ];
    return {
      left: [point[0] - normal[0], point[1] - normal[1]] as PlanPoint,
      right: [point[0] + normal[0], point[1] + normal[1]] as PlanPoint,
    };
  });
}
