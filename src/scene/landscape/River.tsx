import { useEffect, useMemo } from "react";
import { createRiverGeometry } from "./riverGeometry";
import { WATER_COLOUR } from "./waterColour";

const RIVER_WIDTH_M = 30;

export function River() {
  const geometry = useMemo(() => createRiverGeometry(RIVER_WIDTH_M), []);
  useEffect(() => () => geometry.dispose(), [geometry]);
  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial color={WATER_COLOUR} roughness={0.2} />
    </mesh>
  );
}
