import { Vector3 } from "three";
import type { Rect } from "../layout/sitePlan";
import { DepthCuedLine } from "./DepthCuedLine";

const FILL_HEIGHT_M = 0.2;
const BORDER_HEIGHT_M = 0.25;

/** Marks a rectangle on the ground with a translucent fill and a crisp border. */
export function GroundOutline({ rect, color }: { rect: Rect; color: string }) {
  return (
    <group>
      <mesh
        position={[rect.x, FILL_HEIGHT_M, rect.z]}
        rotation-x={-Math.PI / 2}
        renderOrder={5}
      >
        <planeGeometry args={[rect.width, rect.depth]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.16}
          depthWrite={false}
        />
      </mesh>
      <DepthCuedLine
        points={cornersOf(rect)}
        color={color}
        lineWidth={2.5}
        opacity={1}
      />
    </group>
  );
}

/** Returns the rectangle's corners in order, ending where it starts so the border closes. */
function cornersOf(rect: Rect) {
  const left = rect.x - rect.width / 2;
  const right = rect.x + rect.width / 2;
  const top = rect.z - rect.depth / 2;
  const bottom = rect.z + rect.depth / 2;
  const corner = (x: number, z: number) => new Vector3(x, BORDER_HEIGHT_M, z);
  return [
    corner(left, top),
    corner(right, top),
    corner(right, bottom),
    corner(left, bottom),
    corner(left, top),
  ];
}
