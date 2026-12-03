import { useEffect, useMemo } from "react";
import { Trees } from "../town/Trees";
import { createRiverGeometry } from "./riverGeometry";
import { createSandBarGeometry, riverBendSandBars } from "./riverSandBars";
import { riverbankTreeSites } from "./riverbankTreeSites";

const BANK_TREE_SITES = riverbankTreeSites();

/** Draws the river winding from the mountains to the lake, with sand bars in its bends and trees along its banks. */
export function River() {
  const geometries = useMemo(
    () => ({
      water: createRiverGeometry(),
      sandBars: createSandBarGeometry(riverBendSandBars()),
    }),
    [],
  );
  useEffect(
    () => () =>
      Object.values(geometries).forEach((geometry) => geometry.dispose()),
    [geometries],
  );
  return (
    <>
      <mesh geometry={geometries.water}>
        {/* The river fades out as it enters the lake, so it draws after the lake without hiding it. */}
        <meshStandardMaterial
          vertexColors
          transparent
          depthWrite={false}
          roughness={0.2}
        />
      </mesh>
      <mesh geometry={geometries.sandBars} receiveShadow>
        <meshStandardMaterial vertexColors />
      </mesh>
      <Trees sites={BANK_TREE_SITES} />
    </>
  );
}
