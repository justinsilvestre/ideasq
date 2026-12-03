import { Html } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import type { ComponentProps } from "react";
import { useMemo } from "react";

/**
 * Places HTML at a point in the model, like drei's `Html`, but always inside the canvas's own container.
 * Left to choose, `Html` moves to another element once pointer events connect, and the first one mounted loses its content.
 */
export function ModelHtml(props: ComponentProps<typeof Html>) {
  const container = useThree((state) => state.gl.domElement.parentElement);
  const portal = useMemo(
    () => container && { current: container },
    [container],
  );
  return portal ? <Html portal={portal} {...props} /> : null;
}
