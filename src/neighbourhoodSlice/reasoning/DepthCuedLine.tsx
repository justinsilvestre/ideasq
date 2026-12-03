import { Line } from "@react-three/drei";
import type { Vector3 } from "three";

/**
 * Draws a line that stays visible behind buildings:
 * solid where nothing is in front of it, dashed where something hides it.
 */
export function DepthCuedLine({
  points,
  color,
  lineWidth,
  opacity,
}: {
  points: Vector3[];
  color: string;
  lineWidth: number;
  opacity: number;
}) {
  return (
    <>
      <Line
        points={points}
        color={color}
        lineWidth={lineWidth * 0.75}
        transparent
        opacity={opacity * 0.7}
        depthTest={false}
        dashed
        dashSize={0.8}
        gapSize={0.6}
        renderOrder={10}
      />
      <Line
        points={points}
        color={color}
        lineWidth={lineWidth}
        transparent
        opacity={opacity}
        renderOrder={11}
      />
    </>
  );
}
