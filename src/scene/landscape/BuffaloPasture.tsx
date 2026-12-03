import { Instance, Instances, Line } from "@react-three/drei";
import { useMemo } from "react";
import { Shape, Vector2 } from "three";
import { pastureOutline, placeBuffalo } from "./pastureLayout";

const BUFFALO_COUNT = 20;
const BUFFALO_SEED = 1956;
const PASTURE_Y = 0.2;
const FENCE_HEIGHT_M = 1.2;
const BUFFALO_SIZE_M: [number, number, number] = [2.8, 1.4, 1.5];

/** Draws the fenced pasture on the river's east bank where buffalo graze. */
export function BuffaloPasture() {
  const outline = useMemo(() => pastureOutline(), []);
  const shape = useMemo(
    () => new Shape(outline.map(([x, z]) => new Vector2(x, -z))),
    [outline],
  );
  const fence = useMemo(
    () =>
      [...outline, outline[0]!].map(
        ([x, z]) => [x, FENCE_HEIGHT_M, z] satisfies [number, number, number],
      ),
    [outline],
  );
  const buffalo = useMemo(() => placeBuffalo(BUFFALO_COUNT, BUFFALO_SEED), []);
  return (
    <>
      <mesh rotation-x={-Math.PI / 2} position-y={PASTURE_Y} receiveShadow>
        <shapeGeometry args={[shape]} />
        <meshStandardMaterial color="#c3cf7e" />
      </mesh>
      <Line points={fence} color="#7a5a3a" lineWidth={1.5} />
      <Instances limit={BUFFALO_COUNT} castShadow>
        <boxGeometry args={BUFFALO_SIZE_M} />
        <meshStandardMaterial color="#3b3b3d" />
        {buffalo.map(({ x, z, heading }) => (
          <Instance
            key={`${x},${z}`}
            position={[x, PASTURE_Y + BUFFALO_SIZE_M[1] / 2, z]}
            rotation-y={heading}
          />
        ))}
      </Instances>
    </>
  );
}
