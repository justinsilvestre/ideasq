import { useMemo } from "react";
import { SQUARE_PAVING_Y } from "../../layout/centralSquarePlan";
import {
  squarePavingGeometry,
  squareWaterGeometry,
} from "./squarePavingGeometry";

/** Draws the patterns in the square's paving and the water in its basins, in one draw call each. */
export function SquarePaving() {
  const geometries = useMemo(
    () => ({ paving: squarePavingGeometry(), water: squareWaterGeometry() }),
    [],
  );
  return (
    <group position-y={SQUARE_PAVING_Y}>
      <mesh geometry={geometries.paving} receiveShadow>
        <meshStandardMaterial vertexColors />
      </mesh>
      <mesh geometry={geometries.water}>
        <meshStandardMaterial vertexColors roughness={0.15} metalness={0.1} />
      </mesh>
    </group>
  );
}
