import { useEffect, useMemo } from "react";
import { Instances } from "../town/InstancedBuildings";
import { createLakeBeachGeometry } from "./lakeBeachGeometry";
import { createLakeGeometry } from "./lakeGeometry";
import { createLakeReedClumpGeometry } from "./lakeReedClumpGeometry";
import { lakeReedSites } from "./lakeReedSites";

const REED_SITES = lakeReedSites();

/** Draws the lake south of the town, with its sandy beaches and reedy stretches along a ragged shore. */
export function Lake() {
  const geometries = useMemo(
    () => ({
      water: createLakeGeometry(),
      beach: createLakeBeachGeometry(),
      reed: createLakeReedClumpGeometry(),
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
        <meshStandardMaterial vertexColors roughness={0.2} />
      </mesh>
      <mesh geometry={geometries.beach} receiveShadow>
        <meshStandardMaterial vertexColors />
      </mesh>
      <Instances geometry={geometries.reed} sites={REED_SITES} y={0}>
        <meshStandardMaterial color="#ffffff" flatShading />
      </Instances>
    </>
  );
}
