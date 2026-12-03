import { useThree } from "@react-three/fiber";
import { useLayoutEffect } from "react";
import type { PerspectiveCamera } from "three";
import { verticalFieldOfView } from "./verticalFieldOfView";

/** The field of view the site's views were framed for, on a wide screen such as a projector. */
const MIN_VERTICAL_DEG = 45;

/** On a phone held upright, the view is widened to span this much across, so that framed buildings are not cut off at the sides. */
const MIN_HORIZONTAL_DEG = 40;

/**
 * Widens the camera's field of view on tall, narrow screens, and narrows it back when the screen turns wide.
 * The view spans at least `minVerticalDeg` from top to bottom and `minHorizontalDeg` from side to side.
 */
export function FieldOfViewFit({
  minVerticalDeg = MIN_VERTICAL_DEG,
  minHorizontalDeg = MIN_HORIZONTAL_DEG,
}: {
  minVerticalDeg?: number;
  minHorizontalDeg?: number;
}) {
  const getState = useThree((state) => state.get);
  const aspect = useThree((state) => state.size.width / state.size.height);
  useLayoutEffect(() => {
    const camera = getState().camera as PerspectiveCamera;
    camera.fov = verticalFieldOfView(aspect, {
      minVerticalDeg,
      minHorizontalDeg,
    });
    camera.updateProjectionMatrix();
  }, [getState, aspect, minVerticalDeg, minHorizontalDeg]);
  return null;
}
