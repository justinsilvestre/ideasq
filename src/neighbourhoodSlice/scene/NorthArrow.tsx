import { Shape } from "three";
import { GroundNote } from "./GroundNote";

const ARROW_SHAPE = arrowShape();

/** Lays a small arrow on the ground pointing north, which is −z, with an "N" beyond its tip. */
export function NorthArrow({ x, z }: { x: number; z: number }) {
  return (
    <group position={[x, 0, z]}>
      <mesh position-y={0.1} rotation-x={-Math.PI / 2}>
        <shapeGeometry args={[ARROW_SHAPE]} />
        <meshStandardMaterial color="#4f4a45" />
      </mesh>
      <GroundNote position={[0, 0.3, -5]}>N</GroundNote>
    </group>
  );
}

/** Returns an arrowhead outline whose tip points along +y, which becomes −z once the shape is laid flat. */
function arrowShape() {
  const shape = new Shape();
  shape.moveTo(0, 3.5);
  shape.lineTo(1.4, -2);
  shape.lineTo(0, -1);
  shape.lineTo(-1.4, -2);
  shape.closePath();
  return shape;
}
