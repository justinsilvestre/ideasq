/** Returns the points of a polyline with extra points inserted so that none lie more than `spacing` apart. */
export function densifyPolyline(points: [number, number][], spacing: number) {
  const dense: [number, number][] = points.slice(0, 1);
  for (let index = 1; index < points.length; index++) {
    const [x1, z1] = points[index - 1]!;
    const [x2, z2] = points[index]!;
    const steps = Math.max(
      1,
      Math.ceil(Math.hypot(x2 - x1, z2 - z1) / spacing),
    );
    for (let step = 1; step <= steps; step++) {
      dense.push([
        x1 + ((x2 - x1) * step) / steps,
        z1 + ((z2 - z1) * step) / steps,
      ]);
    }
  }
  return dense;
}
