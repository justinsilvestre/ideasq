import { useMemo } from "react";
import { CapsuleGeometry } from "three";
import { InstancedModel } from "../models/InstancedModel";
import { benchModel, lampPostModel } from "../models/streetFurnitureModels";
import { Instances } from "./InstancedBuildings";
import { SQUARE_BENCH_SITES, SQUARE_LAMP_SITES } from "./squareFurnitureSites";
import { SQUARE_PEOPLE_SITES } from "./squarePeopleSites";

const PERSON_RADIUS_M = 0.25;
const PERSON_HEIGHT_M = 1.7;

/** Draws the benches, lamp posts and people on the central square, each kind in a single draw call. */
export function SquareFurniture() {
  const geometries = useMemo(
    () => ({
      bench: benchModel(),
      lamp: lampPostModel(),
      person: new CapsuleGeometry(
        PERSON_RADIUS_M,
        PERSON_HEIGHT_M - 2 * PERSON_RADIUS_M,
        2,
        6,
      ),
    }),
    [],
  );
  return (
    <>
      <InstancedModel geometry={geometries.bench} sites={SQUARE_BENCH_SITES} />
      <InstancedModel geometry={geometries.lamp} sites={SQUARE_LAMP_SITES} />
      <Instances
        geometry={geometries.person}
        sites={SQUARE_PEOPLE_SITES}
        y={PERSON_HEIGHT_M / 2}
        castShadow
      >
        <meshStandardMaterial color="#ffffff" />
      </Instances>
    </>
  );
}
