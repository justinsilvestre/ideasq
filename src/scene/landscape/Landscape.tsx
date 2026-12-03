import { useEffect, useMemo } from "react";
import { BuffaloPasture } from "./BuffaloPasture";
import { IrrigationChannels } from "./IrrigationChannels";
import { Lake } from "./Lake";
import { ForestTrees } from "./ForestTrees";
import { Land } from "./Land";
import { River } from "./River";
import { createPlainGroundGeometry } from "./plainGroundGeometry";

const GROUND_SIZE_M = 12_000;
const GROUND_VERTEX_SPACING_M = 60;
const GROUND_DEPTH_M = -40;

/** Draws the land around the town: the plain and its wooded hills, the terraced and forested mountains to the north, the lake to the south, and the river between them. */
export function Landscape() {
  return (
    <>
      <Ground />
      <Land />
      <ForestTrees />
      <Lake />
      <River />
      <IrrigationChannels />
      <BuffaloPasture />
    </>
  );
}

function Ground() {
  const geometry = useMemo(
    () => createPlainGroundGeometry(GROUND_SIZE_M, GROUND_VERTEX_SPACING_M),
    [],
  );
  useEffect(() => () => geometry.dispose(), [geometry]);
  return (
    // The plain lies below the land and the lakebed, so it shows only beyond them, in the haze.
    <mesh geometry={geometry} position-y={GROUND_DEPTH_M} receiveShadow>
      <meshStandardMaterial vertexColors />
    </mesh>
  );
}
