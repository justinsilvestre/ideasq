/**
 * Returns the longest straight-line walk to the nearer of two stores that stand `gapAngle` radians apart
 * on a ring `storeRadius` from the centre of a round town.
 * The farthest point lies on the town edge, halfway between the two stores.
 */
export function farthestWalkAcrossGap(
  gapAngle: number,
  storeRadius: number,
  townRadius: number,
) {
  const halfGap = gapAngle / 2;
  return Math.hypot(
    townRadius * Math.cos(halfGap) - storeRadius,
    townRadius * Math.sin(halfGap),
  );
}

/** Returns the longest walk from anywhere in the town to the nearest of `count` stores spaced evenly on the ring. */
export function farthestWalkToNearestStore(
  count: number,
  storeRadius: number,
  townRadius: number,
) {
  return farthestWalkAcrossGap((2 * Math.PI) / count, storeRadius, townRadius);
}

/** Returns the fewest evenly spaced stores on the ring that keep every home within `maxWalk` of one. */
export function fewestStoresWithinWalk(
  maxWalk: number,
  storeRadius: number,
  townRadius: number,
) {
  let count = 1;
  while (farthestWalkToNearestStore(count, storeRadius, townRadius) > maxWalk)
    count += 1;
  return count;
}

/** Returns the widest angle between neighbours among directions given in radians, going once around the circle. */
export function widestGapBetween(angles: number[]) {
  const sorted = [...angles].sort((a, b) => a - b);
  const gaps = sorted.map(
    (angle, index) =>
      (sorted[index + 1] ?? (sorted[0] ?? 0) + 2 * Math.PI) - angle,
  );
  return Math.max(...gaps);
}
