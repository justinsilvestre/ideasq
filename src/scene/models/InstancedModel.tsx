import type { BufferGeometry } from "three";
import type { InstanceSite } from "../town/InstancedBuildings";
import { Instances } from "../town/InstancedBuildings";
import { MODEL_MATERIAL } from "./modelMaterial";

/**
 * Draws a copy of one model at every site, in a single draw call. The model's front, its +z side, faces the way the site is turned.
 * A `name` lets the tour find the copies in the scene to feature them.
 */
export function InstancedModel({
  geometry,
  sites,
  name,
}: {
  geometry: BufferGeometry;
  sites: InstanceSite[];
  name?: string;
}) {
  return (
    <Instances geometry={geometry} sites={sites} y={0} castShadow name={name}>
      <primitive object={MODEL_MATERIAL} attach="material" />
    </Instances>
  );
}
