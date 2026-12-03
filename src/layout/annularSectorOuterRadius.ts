/** Returns how far a ring segment spanning `angle` radians must reach, from `innerRadius`, to cover `areaM2`. */
export function annularSectorOuterRadius(
  areaM2: number,
  innerRadius: number,
  angle: number,
) {
  return Math.sqrt((2 * areaM2) / angle + innerRadius ** 2);
}
