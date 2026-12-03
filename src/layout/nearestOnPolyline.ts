type PlanPoint = [number, number];

/**
 * Returns how far a point lies from a polyline, and the heading of the segment nearest to it,
 * as an angle measured from east toward south.
 */
export function nearestOnPolyline(
  point: { x: number; z: number },
  points: PlanPoint[],
) {
  let nearest = { distance: Infinity, heading: 0 };
  for (let index = 1; index < points.length; index++) {
    const [x1, z1] = points[index - 1]!;
    const [x2, z2] = points[index]!;
    const distance = distanceToSegment(point, [x1, z1], [x2, z2]);
    if (distance < nearest.distance)
      nearest = { distance, heading: Math.atan2(z2 - z1, x2 - x1) };
  }
  return nearest;
}

function distanceToSegment(
  point: { x: number; z: number },
  [x1, z1]: PlanPoint,
  [x2, z2]: PlanPoint,
) {
  const dx = x2 - x1;
  const dz = z2 - z1;
  const lengthSquared = dx * dx + dz * dz || 1;
  const along = ((point.x - x1) * dx + (point.z - z1) * dz) / lengthSquared;
  const clamped = Math.min(Math.max(along, 0), 1);
  return Math.hypot(point.x - x1 - clamped * dx, point.z - z1 - clamped * dz);
}
