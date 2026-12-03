import { BoxGeometry } from "three";
import { eaveHeightOf } from "../../layout/eaveHeightOf";
import type { Palette } from "./buildingParts";
import {
  CREAM_PALETTE,
  frontDoor,
  storeyWindows,
  walls,
  windows,
} from "./buildingParts";
import type { Shape } from "./genericModel";
import { DOOR_COLOUR } from "./genericModel";
import { box, column, mergeParts, part } from "./modelParts";
import { flatRoof } from "./roofParts";

const ARCADE_DEPTH_M = 3.5;
const ARCADE_HEIGHT_M = 3.6;
const ARCADE_BAY_M = 4;
const SOLAR_PANEL_COLOUR = "#2f4a6b";

/**
 * Builds the administration: offices above a ground-floor arcade that runs the length of its front,
 * where residents walk in under cover to glazed counters, and solar panels on its flat roof.
 */
export function administrationModel(shape: Shape, roofColour: string) {
  const { width, depth } = shape;
  const y = eaveHeightOf(shape);
  const palette = CREAM_PALETTE;
  const groundDepth = depth - ARCADE_DEPTH_M;
  const upperHeight = y - ARCADE_HEIGHT_M;
  return mergeParts([
    box(
      [width, upperHeight, depth],
      [0, ARCADE_HEIGHT_M + upperHeight / 2, 0],
      palette.wall,
    ),
    box(
      [width, ARCADE_HEIGHT_M, groundDepth],
      [0, ARCADE_HEIGHT_M / 2, -ARCADE_DEPTH_M / 2],
      palette.wall,
    ),
    box(
      [width + 0.3, 0.6, depth + 0.3],
      [0, ARCADE_HEIGHT_M + 0.3, 0],
      palette.trim,
    ),
    box(
      [width - 2, 2.7, 0.2],
      [0, 1.75, groundDepth / 2 - ARCADE_DEPTH_M / 2],
      palette.glass,
    ),
    box(
      [4, 2.9, 0.3],
      [0, 1.65, groundDepth / 2 - ARCADE_DEPTH_M / 2 + 0.1],
      DOOR_COLOUR,
    ),
    ...arcadeColumns(width, depth / 2 - 0.45, palette.trim),
    box([width + 0.3, 0.3, depth + 0.3], [0, 0.15, 0], palette.plinth),
    ...windows(
      width,
      depth,
      { ...storeyWindows(shape.storeys, 2.4, 1), width: 1.5 },
      palette.glass,
    ),
    ...windows(
      width,
      depth,
      { ...storeyWindows(1, 3.2), width: 2 },
      palette.glass,
      ["back", "left", "right"],
    ),
    ...flatRoof(
      { width, depth, y },
      { roof: roofColour, parapet: palette.trim },
    ),
    ...solarPanels(width - 6, depth - 5, y + 0.6),
  ]);
}

function arcadeColumns(width: number, z: number, colour: string) {
  const count = Math.floor(width / ARCADE_BAY_M) + 1;
  const first = -((count - 1) * ARCADE_BAY_M) / 2;
  return Array.from({ length: count }, (_, index) =>
    box(
      [0.7, ARCADE_HEIGHT_M, 0.7],
      [first + index * ARCADE_BAY_M, ARCADE_HEIGHT_M / 2, z],
      colour,
    ),
  );
}

/** Returns rows of solar panels tilted toward the equator's sun, filling a `width` × `depth` patch of roof. */
function solarPanels(width: number, depth: number, y: number) {
  const rowCount = Math.max(1, Math.floor(depth / 2.6));
  return Array.from({ length: rowCount }, (_, index) =>
    part(new BoxGeometry(width, 0.12, 1.8).rotateX(0.18), SOLAR_PANEL_COLOUR, [
      0,
      y + 0.4,
      -depth / 2 + 1.3 + index * 2.6,
    ]),
  );
}

const COURT_PALETTE = {
  wall: "#efe5d0",
  trim: "#fbf7ee",
  glass: "#566a78",
  plinth: "#cdbf9f",
} satisfies Palette;

const PODIUM_M = 1.2;
const PORTICO = { width: 14, depth: 3, columns: 6 };

/**
 * Builds the court: a stone building raised on a podium, with tall windows,
 * and a pedimented portico reached by broad steps in the middle of its front.
 */
export function courtModel(shape: Shape, roofColour: string) {
  const { width, depth } = shape;
  const wallHeight = eaveHeightOf(shape) + 0.8;
  const palette = COURT_PALETTE;
  const front = depth / 2;
  const tallWindows = {
    spacing: 3.4,
    width: 1.3,
    height: 2.6,
    rowHeights: [2.0, 5.4].map((h) => h + PODIUM_M),
  };
  return mergeParts([
    box([width + 2, PODIUM_M, depth + 2], [0, PODIUM_M / 2, 0], palette.plinth),
    ...walls(width, depth, wallHeight, palette).map((p) =>
      p.translate(0, PODIUM_M, 0),
    ),
    ...windows(width, depth, tallWindows, palette.glass, [
      "back",
      "left",
      "right",
    ]),
    ...windows(width, depth, tallWindows, palette.glass, ["front"]).filter(
      (pane) => Math.abs(paneX(pane)) > PORTICO.width / 2,
    ),
    frontDoor(depth, 0, [3, 4.4], DOOR_COLOUR).translate(0, PODIUM_M, 0),
    ...portico(front, PODIUM_M + wallHeight, palette),
    ...steps(
      front + PORTICO.depth,
      PORTICO.width + 4,
      PODIUM_M,
      palette.plinth,
    ),
    ...courtRoof(width, depth, PODIUM_M + wallHeight, roofColour),
  ]);
}

function paneX(pane: ReturnType<typeof box>) {
  pane.computeBoundingBox();
  return pane.boundingBox
    ? (pane.boundingBox.min.x + pane.boundingBox.max.x) / 2
    : 0;
}

function portico(front: number, top: number, palette: Palette) {
  const { width, depth, columns } = PORTICO;
  const columnHeight = top - PODIUM_M - 1.2;
  const columnZ = front + depth - 0.6;
  const spacing = (width - 1.6) / (columns - 1);
  return [
    box(
      [width + 1, PODIUM_M, depth + 0.5],
      [0, PODIUM_M / 2, front + depth / 2],
      palette.plinth,
    ),
    ...Array.from({ length: columns }, (_, index) =>
      column(
        0.45,
        columnHeight,
        [-width / 2 + 0.8 + index * spacing, PODIUM_M, columnZ],
        palette.trim,
      ),
    ),
    box(
      [width + 0.6, 1.2, depth + 0.6],
      [0, top - 0.6, front + depth / 2],
      palette.trim,
    ),
    pediment(
      [width + 0.6, 2.6, depth + 0.6],
      [front + depth / 2, top],
      palette.trim,
    ),
  ];
}

/** Returns a triangular gable of the given width, height and depth, standing on `y` and centred on `z`. */
function pediment(
  size: [number, number, number],
  [z, y]: [number, number],
  colour: string,
) {
  const geometry = new BoxGeometry(...size);
  const positions = geometry.getAttribute("position");
  for (let index = 0; index < positions.count; index++) {
    if (positions.getY(index) > 0) positions.setX(index, 0);
  }
  geometry.computeVertexNormals();
  return part(geometry, colour, [0, y + size[1] / 2, z]);
}

function steps(front: number, width: number, height: number, colour: string) {
  const count = 4;
  return Array.from({ length: count }, (_, index) => {
    const stepHeight = (height * (count - index)) / count;
    return box(
      [width, stepHeight, 0.5],
      [0, stepHeight / 2, front + 0.25 + index * 0.5],
      colour,
    );
  });
}

function courtRoof(width: number, depth: number, y: number, colour: string) {
  return [
    box([width + 1, 0.5, depth + 1], [0, y + 0.25, 0], colour),
    box([width - 4, 1.6, depth - 4], [0, y + 1.3, 0], colour),
    box([8, 2.2, 8], [0, y + 3.2, 0], COURT_PALETTE.trim),
    box([9, 0.4, 9], [0, y + 4.5, 0], colour),
  ];
}

const POLICE_PALETTE = {
  wall: "#f7f6f2",
  trim: "#2f5c8f",
  glass: "#4d6375",
  plinth: "#b9bec4",
} satisfies Palette;

const POLICE_BLUE = "#2f5c8f";

/**
 * Builds the police department: a white building with a blue band at each floor,
 * an entrance canopy with a blue lamp beside it, and a radio mast on its flat roof.
 */
export function policeModel(shape: Shape, roofColour: string) {
  const { width, depth } = shape;
  const y = eaveHeightOf(shape);
  const palette = POLICE_PALETTE;
  const front = depth / 2;
  return mergeParts([
    ...walls(width, depth, y, palette),
    box([width + 0.3, 0.8, depth + 0.3], [0, 3.6, 0], POLICE_BLUE),
    ...windows(
      width,
      depth,
      { ...storeyWindows(shape.storeys, 2.8), width: 1.6 },
      palette.glass,
    ),
    frontDoor(depth, 0, [3.2, 2.8], palette.glass),
    box([10, 0.4, 3], [0, 3.1, front + 1.5], POLICE_BLUE),
    column(0.15, 2.9, [-4.6, 0, front + 2.8], "#d9dde2"),
    column(0.15, 2.9, [4.6, 0, front + 2.8], "#d9dde2"),
    column(0.1, 3.2, [6.4, 0, front + 1.6], "#3a3f45"),
    box([0.7, 0.6, 0.7], [6.4, 3.5, front + 1.6], "#3d7bd9"),
    ...flatRoof(
      { width, depth, y },
      { roof: roofColour, parapet: POLICE_BLUE },
    ),
    column(0.18, 12, [width / 2 - 4, y, -depth / 2 + 3], "#c4c9cf"),
    box([3, 0.15, 0.15], [width / 2 - 4, y + 10, -depth / 2 + 3], "#c4c9cf"),
    box([2, 0.15, 0.15], [width / 2 - 4, y + 8, -depth / 2 + 3], "#c4c9cf"),
  ]);
}
