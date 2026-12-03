import { BufferAttribute, Color, PlaneGeometry } from "three";
import { unterracedHeightAt } from "../../layout/siteGeography";
import {
  groundHeightAt,
  surfaceHeightAt,
  TREE_LINE_M,
  woodlandAt,
} from "./forestCover";
import { lakeShoreZAt } from "./lakeShore";
import { meadowColourAt } from "./plainGroundGeometry";
import { forestColourAt } from "./terrainColour";

const HALF_WIDTH_M = 5000;

/** The lakebed drops this far below level ground at the shore, then slopes down further offshore, to `LAKEBED_DEEPEST_M`. */
const LAKEBED_SHORE_DEPTH_M = 2;
const LAKEBED_SLOPE = 0.05;
const LAKEBED_DEEPEST_M = 30;
const ROCK = new Color("#8a8a84");

/**
 * Builds the land between two distances south, `southZ` and `northZ`, as a grid with vertices `spacing` metres apart,
 * raised to its surface: the ground, or the top of the forest canopy where trees cover it.
 * Each vertex carries the colour of the open ground there (`color`, meadow or rock), the colour of forest there (`forestColour`),
 * how far it lies inside the forest (`woodland`, negative outside), and the height of the slope before terracing (`unterracedHeight`).
 */
export function createLandGeometry(
  southZ: number,
  northZ: number,
  spacing: number,
) {
  const depth = southZ - northZ;
  const geometry = new PlaneGeometry(
    HALF_WIDTH_M * 2,
    depth,
    Math.round((HALF_WIDTH_M * 2) / spacing),
    Math.round(depth / spacing),
  );
  geometry.rotateX(-Math.PI / 2);
  geometry.translate(0, 0, (southZ + northZ) / 2);
  shapeSurface(geometry);
  geometry.computeVertexNormals();
  return geometry;
}

function shapeSurface(geometry: PlaneGeometry) {
  const positions = geometry.attributes.position!;
  const groundColours = new Float32Array(positions.count * 3);
  const forestColours = new Float32Array(positions.count * 3);
  const woodland = new Float32Array(positions.count);
  const unterracedHeights = new Float32Array(positions.count);
  for (let index = 0; index < positions.count; index++) {
    const x = positions.getX(index);
    const z = positions.getZ(index);
    positions.setY(index, landHeightAt(x, z));
    woodland[index] = woodlandAt(x, z);
    unterracedHeights[index] = unterracedHeightAt(x, z);
    openGroundColourAt(x, z).toArray(groundColours, index * 3);
    forestColourAt(x, z).toArray(forestColours, index * 3);
  }
  geometry.setAttribute("color", new BufferAttribute(groundColours, 3));
  geometry.setAttribute("forestColour", new BufferAttribute(forestColours, 3));
  geometry.setAttribute("woodland", new BufferAttribute(woodland, 1));
  geometry.setAttribute(
    "unterracedHeight",
    new BufferAttribute(unterracedHeights, 1),
  );
}

/**
 * Returns the height of the land's surface at a point, or of the lakebed offshore,
 * which lies well below the water so that the two never flicker through each other in the distance.
 */
export function landHeightAt(x: number, z: number) {
  const offshore = z - lakeShoreZAt(x);
  if (offshore <= 0) return surfaceHeightAt(x, z);
  return -Math.min(
    LAKEBED_SHORE_DEPTH_M + offshore * LAKEBED_SLOPE,
    LAKEBED_DEEPEST_M,
  );
}

/** Returns the colour of open ground at a point: bare rock on the highest ridges, and meadow elsewhere. */
function openGroundColourAt(x: number, z: number) {
  return groundHeightAt(x, z) >= TREE_LINE_M ? ROCK : meadowColourAt(x, z);
}
