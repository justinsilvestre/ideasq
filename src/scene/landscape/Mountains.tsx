import { useEffect, useMemo } from "react";
import { createMountainGeometry } from "./mountainGeometry";

const VERTEX_SPACING_M = 15;

export function Mountains() {
  const geometry = useMemo(() => createMountainGeometry(VERTEX_SPACING_M), []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return (
    <mesh geometry={geometry} receiveShadow>
      <meshStandardMaterial vertexColors roughness={0.95} />
    </mesh>
  );
}
