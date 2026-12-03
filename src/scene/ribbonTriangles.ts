/** Returns the triangle indices of a band whose vertices alternate between its left and right edges. */
export function ribbonTriangles(pointCount: number) {
  const indices = [];
  for (let index = 0; index < pointCount - 1; index++) {
    const left = index * 2;
    indices.push(left, left + 1, left + 2, left + 1, left + 3, left + 2);
  }
  return indices;
}
