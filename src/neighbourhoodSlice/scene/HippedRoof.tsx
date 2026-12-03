import { useMemo } from "react";
import { hippedRoofGeometry } from "../../scene/hippedRoofGeometry";

const EAVE_OVERHANG_M = 2;
const FASCIA_M = 0.3;

/**
 * Draws a low hipped roof over a `length` × `depth` footprint centred on the origin,
 * with deep eaves that shade the walls beneath. `pitch` is the roof's rise over its run.
 */
export function HippedRoof({
  length,
  depth,
  eaveHeight,
  pitch,
  color,
}: {
  length: number;
  depth: number;
  eaveHeight: number;
  pitch: number;
  color: string;
}) {
  const roofLength = length + 2 * EAVE_OVERHANG_M;
  const roofSpan = depth + 2 * EAVE_OVERHANG_M;
  const geometry = useMemo(
    () => hippedRoofGeometry(roofLength, roofSpan, (roofSpan / 2) * pitch),
    [roofLength, roofSpan, pitch],
  );
  return (
    <group position-y={eaveHeight}>
      <mesh position-y={FASCIA_M / 2} castShadow receiveShadow>
        <boxGeometry args={[roofLength, FASCIA_M, roofSpan]} />
        <meshStandardMaterial color="#f6ead6" />
      </mesh>
      <mesh geometry={geometry} position-y={FASCIA_M} castShadow receiveShadow>
        <meshStandardMaterial color={color} flatShading />
      </mesh>
    </group>
  );
}
