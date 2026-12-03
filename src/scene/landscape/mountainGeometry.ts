import { BufferAttribute, Color, PlaneGeometry } from "three";
import { MOUNTAIN_FOOT_Z, terrainHeightAt } from "../../layout/siteGeography";
import { terrainColour } from "./terrainColour";

const HALF_WIDTH_M = 4500;
const FAR_Z = -4600;

/**
 * Builds the mountainside north of the plain as a grid with vertices `spacing` metres apart,
 * raised to the terrain's height and coloured by height.
 */
export function createMountainGeometry(spacing: number) {
  const depth = MOUNTAIN_FOOT_Z - FAR_Z;
  const geometry = new PlaneGeometry(
    HALF_WIDTH_M * 2,
    depth,
    Math.round((HALF_WIDTH_M * 2) / spacing),
    Math.round(depth / spacing),
  );
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(0, 0, (MOUNTAIN_FOOT_Z + FAR_Z) / 2);
  raiseAndColour(geometry);
  geometry.computeVertexNormals();
  return geometry;
}

function raiseAndColour(geometry: PlaneGeometry) {
  const positions = geometry.attributes.position!;
  const colours = new Float32Array(positions.count * 3);
  const coloursByHex = new Map<string, Color>();
  for (let index = 0; index < positions.count; index++) {
    const height = terrainHeightAt(
      positions.getX(index),
      positions.getZ(index),
    );
    positions.setY(index, height);
    const hex = terrainColour(height);
    if (!coloursByHex.has(hex)) coloursByHex.set(hex, new Color(hex));
    coloursByHex.get(hex)!.toArray(colours, index * 3);
  }
  geometry.setAttribute("color", new BufferAttribute(colours, 3));
}
