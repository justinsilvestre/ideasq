import type { BufferGeometry } from "three";
import { box } from "./modelParts";
import { windowOffsets } from "./windowOffsets";

/** The colours of a building's walls and their details. */
export type Palette = {
  wall: string;
  trim: string;
  glass: string;
  plinth: string;
};

export const CREAM_PALETTE = {
  wall: "#f4ecdd",
  trim: "#fffaf0",
  glass: "#5f7383",
  plinth: "#c9bda3",
} satisfies Palette;

/** How a wall's windows are laid out, in metres. `rowHeights` are the heights of the middles of each row. */
export type WindowRows = {
  spacing: number;
  width: number;
  height: number;
  rowHeights: number[];
};

const STOREY_M = 3.2;
const PLINTH_M = 0.4;
const PANE_DEPTH_M = 0.24;
const END_MARGIN_M = 2.4;

/** Returns window rows with one row on each storey, from the `firstStorey`th up, counting the ground floor as 0. */
export function storeyWindows(
  storeys: number,
  spacing = 3.2,
  firstStorey = 0,
): WindowRows {
  const rowHeights = Array.from(
    { length: storeys - firstStorey },
    (_, index) => PLINTH_M + (firstStorey + index) * STOREY_M + 1.7,
  );
  return { spacing, width: 1.3, height: 1.9, rowHeights };
}

/** Returns plain walls `height` metres tall on a stone plinth, with a pale band under the eaves. */
export function walls(
  width: number,
  depth: number,
  height: number,
  palette: Palette,
) {
  return [
    box([width, height, depth], [0, height / 2, 0], palette.wall),
    box([width + 0.3, 0.7, depth + 0.3], [0, 0.35, 0], palette.plinth),
    box([width + 0.3, 0.45, depth + 0.3], [0, height - 0.22, 0], palette.trim),
  ];
}

/** Returns the window panes on every wall of a `width` × `depth` building; `sides` limits them to the named walls. */
export function windows(
  width: number,
  depth: number,
  rows: WindowRows,
  colour: string,
  sides: Side[] = ["front", "back", "left", "right"],
): BufferGeometry[] {
  return sides.flatMap((side) => {
    const face = faceOf(side, width, depth);
    return windowOffsets(face.length, rows.spacing, END_MARGIN_M).flatMap(
      (along) =>
        rows.rowHeights.map((y) =>
          face.alongX
            ? box(
                [rows.width, rows.height, PANE_DEPTH_M],
                [along, y, face.offset],
                colour,
              )
            : box(
                [PANE_DEPTH_M, rows.height, rows.width],
                [face.offset, y, along],
                colour,
              ),
        ),
    );
  });
}

/** A wall of a building whose front faces +z. */
export type Side = "front" | "back" | "left" | "right";

function faceOf(side: Side, width: number, depth: number) {
  if (side === "front")
    return { length: width, offset: depth / 2, alongX: true };
  if (side === "back")
    return { length: width, offset: -depth / 2, alongX: true };
  if (side === "right")
    return { length: depth, offset: width / 2, alongX: false };
  return { length: depth, offset: -width / 2, alongX: false };
}

/** Returns a door `width` × `height` set in the front wall of a building `depth` metres deep, `x` metres from its middle. */
export function frontDoor(
  depth: number,
  x: number,
  size: [number, number],
  colour: string,
) {
  const [width, height] = size;
  return box([width, height, 0.3], [x, height / 2 + 0.2, depth / 2], colour);
}
