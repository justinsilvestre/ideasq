/**
 * Returns the offsets from a face's middle of a row of windows `spacing` metres apart,
 * with every centre at least `margin` metres from either end. A face too short for two windows gets one in its middle.
 */
export function windowOffsets(
  faceLength: number,
  spacing: number,
  margin: number,
) {
  const count = Math.max(
    1,
    Math.floor((faceLength - 2 * margin) / spacing) + 1,
  );
  const first = -((count - 1) * spacing) / 2;
  return Array.from({ length: count }, (_, index) => first + index * spacing);
}
