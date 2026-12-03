import { useEffect, useMemo } from "react";
import { MOUNTAIN_FOOT_Z, SHORE_Z } from "../../layout/siteGeography";
import { createLandGeometry } from "./landGeometry";
import { createTerraceMaterial } from "./terraceMaterial";

/**
 * The land is drawn in three bands from south to north: the plain and its hills, down to the lake,
 * the terraced lower slopes, finely enough that each terrace's step shows, and the forested mountains above.
 */
const PLAIN_SOUTH_Z = SHORE_Z + 250;
const PLAIN_SPACING_M = 12;
const TERRACE_BAND_DEPTH_M = 900;
const TERRACE_SPACING_M = 5;
const MOUNTAIN_SPACING_M = 20;
const FAR_Z = -5000;

/** Draws the land around the town: the plain's meadows and wooded hills, the terraced rice fields and the forested mountains. */
export function Land() {
  const material = useMemo(() => createTerraceMaterial(), []);
  const geometries = useMemo(() => {
    const terraceEdgeZ = MOUNTAIN_FOOT_Z - TERRACE_BAND_DEPTH_M;
    return [
      createLandGeometry(PLAIN_SOUTH_Z, MOUNTAIN_FOOT_Z, PLAIN_SPACING_M),
      createLandGeometry(MOUNTAIN_FOOT_Z, terraceEdgeZ, TERRACE_SPACING_M),
      createLandGeometry(terraceEdgeZ, FAR_Z, MOUNTAIN_SPACING_M),
    ];
  }, []);
  useEffect(
    () => () => {
      material.dispose();
      geometries.forEach((geometry) => geometry.dispose());
    },
    [material, geometries],
  );
  return geometries.map((geometry, index) => (
    <mesh key={index} geometry={geometry} material={material} receiveShadow />
  ));
}
