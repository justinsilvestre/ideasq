import { eaveHeightOf } from "../../layout/eaveHeightOf";
import type { Palette } from "./buildingParts";
import {
  CREAM_PALETTE,
  frontDoor,
  storeyWindows,
  walls,
  windows,
} from "./buildingParts";
import { mergeParts } from "./modelParts";
import { hippedRoof } from "./roofParts";

export type Shape = { width: number; depth: number; storeys: number };

export const DOOR_COLOUR = "#7a5a3c";

/** Returns the parts of a building of storeys under a hipped roof: walls with windows on every storey and a door in the front. */
export function storeyedBuildingParts(
  shape: Shape,
  roofColour: string,
  palette: Palette = CREAM_PALETTE,
) {
  const { width, depth } = shape;
  const y = eaveHeightOf(shape);
  return [
    ...walls(width, depth, y, palette),
    ...windows(width, depth, storeyWindows(shape.storeys), palette.glass),
    frontDoor(depth, 0, [2.4, 2.6], DOOR_COLOUR),
    ...hippedRoof({ width, depth, y }, 0.38, 1.5, roofColour),
  ];
}

/** Builds the model of a plain building of storeys, for uses that need nothing more particular. */
export function genericModel(shape: Shape, roofColour: string) {
  return mergeParts(storeyedBuildingParts(shape, roofColour));
}
