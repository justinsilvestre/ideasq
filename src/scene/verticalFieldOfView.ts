/**
 * Returns the camera's vertical field of view, in degrees, for a screen of the given aspect ratio (width over height).
 * It is at least `minVerticalDeg`, and wide enough that the view spans at least `minHorizontalDeg` across, so that a tall, narrow screen still shows what a wide one does.
 */
export function verticalFieldOfView(
  aspect: number,
  {
    minVerticalDeg,
    minHorizontalDeg,
  }: { minVerticalDeg: number; minHorizontalDeg: number },
) {
  const halfHorizontal = (minHorizontalDeg / 360) * Math.PI;
  const verticalForWidthDeg =
    (Math.atan(Math.tan(halfHorizontal) / aspect) * 360) / Math.PI;
  return Math.max(minVerticalDeg, verticalForWidthDeg);
}
