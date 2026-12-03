import { eaveHeightOf } from "../layout/eaveHeightOf";

type Shape = {
  width: number;
  depth: number;
  storeys: number;
  heightM?: number;
};

/** The rise of a hipped roof relative to the building's narrower side, slightly more than the roofs as drawn. */
const ROOF_RISE_PER_SPAN = 0.25;

/** Returns a building's floor area over all its storeys, or the area of open ground. */
export function floorArea({ width, depth, storeys }: Shape) {
  return width * depth * Math.max(storeys, 1);
}

/** Formats an area in square metres, rounded to the nearest ten. */
export function formatArea(areaM2: number) {
  const rounded = Math.round(areaM2 / 10) * 10;
  return `${rounded.toLocaleString("en-GB")} m²`;
}

/** Returns the height of a building's ridge above the ground. */
export function buildingHeight(shape: Shape) {
  const walls = shape.heightM ?? eaveHeightOf(shape);
  return walls + Math.min(shape.width, shape.depth) * ROOF_RISE_PER_SPAN + 1;
}
