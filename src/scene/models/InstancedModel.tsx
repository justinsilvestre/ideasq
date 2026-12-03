import type { BufferGeometry } from "three";
import { MeshStandardMaterial } from "three";
import type { InstanceSite } from "../town/InstancedBuildings";
import { Instances } from "../town/InstancedBuildings";

/** One material for every model, whose colours come from the models' own vertices. */
const MODEL_MATERIAL = new MeshStandardMaterial({ vertexColors: true });

/** Draws a copy of one model at every site, in a single draw call. The model's front, its +z side, faces the way the site is turned. */
export function InstancedModel({
  geometry,
  sites,
}: {
  geometry: BufferGeometry;
  sites: InstanceSite[];
}) {
  return (
    <Instances geometry={geometry} sites={sites} y={0} castShadow>
      <primitive object={MODEL_MATERIAL} attach="material" />
    </Instances>
  );
}
