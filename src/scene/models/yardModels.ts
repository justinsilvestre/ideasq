import type { Palette, Side } from "./buildingParts";
import { walls, windows } from "./buildingParts";
import { storeyedBuildingParts } from "./genericModel";
import { box, mergeParts } from "./modelParts";
import { gabledRoof, sawtoothRoof } from "./roofParts";

type Hall = { width: number; depth: number; heightM: number };

const HALL_PALETTE = {
  wall: "#e3e1d9",
  trim: "#a7b0b6",
  glass: "#5a6d7a",
  plinth: "#9fa49f",
} satisfies Palette;

const ROLLER_DOOR_COLOUR = "#d98b3a";
const BAY_DOOR_COLOUR = "#e0b03c";
const CONCRETE_COLOUR = "#bdb6a8";

/** Returns a band of high windows that light a hall from just under its eaves. */
function clerestory(hall: Hall, sides?: Side[]) {
  const rows = {
    spacing: 6,
    width: 3.4,
    height: 1.2,
    rowHeights: [hall.heightM - 1.6],
  };
  return windows(hall.width, hall.depth, rows, HALL_PALETTE.glass, sides);
}

/** Returns a row of `count` doors of the given size spread along the front (+z) or back (−z) wall. */
function doorRow(
  hall: Hall,
  side: 1 | -1,
  count: number,
  [width, height]: [number, number],
  colour: string,
) {
  const spacing = hall.width / count;
  return Array.from({ length: count }, (_, index) =>
    box(
      [width, height, 0.3],
      [
        -hall.width / 2 + spacing * (index + 0.5),
        height / 2 + 0.2,
        (side * hall.depth) / 2,
      ],
      colour,
    ),
  );
}

/**
 * Builds the central warehouse: a long hall under a low gabled roof with a glazed monitor along its ridge,
 * roller doors where lorries load on its north side, and a raised platform under a canopy where it loads onto the tram to the south.
 */
export function warehouseModel(hall: Hall, roofColour: string) {
  const { width, depth, heightM: y } = hall;
  const rise = 4;
  const platformLength = width * 0.8;
  return mergeParts([
    ...walls(width, depth, y, HALL_PALETTE),
    ...clerestory(hall, ["left", "right"]),
    ...doorRow(hall, -1, 8, [4.2, 5], ROLLER_DOOR_COLOUR),
    ...doorRow(hall, 1, 8, [4.2, 4.4], ROLLER_DOOR_COLOUR).map((door) =>
      door.translate(0, 1.2, 0),
    ),
    box(
      [platformLength, 1.2, 3.5],
      [0, 0.6, depth / 2 + 1.75],
      CONCRETE_COLOUR,
    ),
    box([platformLength, 0.3, 4.6], [0, 6.6, depth / 2 + 2.2], roofColour),
    ...gabledRoof({ width, depth, y }, rise, 1, {
      roof: roofColour,
      wall: HALL_PALETTE.wall,
    }),
    box([width * 0.8, 1.5, 4], [0, y + rise + 0.4, 0], HALL_PALETTE.glass),
    box([width * 0.8 + 0.6, 0.3, 5.2], [0, y + rise + 1.3, 0], roofColour),
  ]);
}

/** Builds the warehouse's office: two storeys of offices, with a covered link reaching west to the warehouse beside it. */
export function warehouseOfficeModel(
  shape: { width: number; depth: number; storeys: number },
  roofColour: string,
  linkLength: number,
) {
  return mergeParts([
    ...storeyedBuildingParts(shape, roofColour),
    box(
      [linkLength + 0.4, 3.6, 4],
      [-(shape.width + linkLength) / 2, 1.8, 0],
      HALL_PALETTE.wall,
    ),
  ]);
}

/** Builds the van depot: a garage hall under a gabled roof, with a bay door for each van along its north side. */
export function depotModel(hall: Hall, roofColour: string) {
  const { width, depth, heightM: y } = hall;
  return mergeParts([
    ...walls(width, depth, y, HALL_PALETTE),
    ...clerestory(hall, ["front", "left", "right"]),
    ...doorRow(hall, -1, 10, [4, 4], "#c9c3b4"),
    ...gabledRoof({ width, depth, y }, 3, 1, {
      roof: roofColour,
      wall: HALL_PALETTE.wall,
    }),
  ]);
}

/**
 * Builds the vehicle workshop: a hall under a sawtooth roof lit from the north,
 * with tall bay doors for buses along its south side and one in its west end, where the tram siding enters.
 */
export function repairWorkshopModel(hall: Hall, roofColour: string) {
  const { width, depth, heightM: y } = hall;
  return mergeParts([
    ...walls(width, depth, y, HALL_PALETTE),
    ...clerestory(hall, ["back"]),
    ...doorRow(hall, 1, 3, [6, 7], BAY_DOOR_COLOUR),
    box([0.3, 7, 6], [-width / 2, 3.7, 0], BAY_DOOR_COLOUR),
    box([width, 0.15, 10], [0, 0.08, depth / 2 + 5], "#8f8a80"),
    ...sawtoothRoof({ width, depth, y }, 5, 3.4, {
      roof: roofColour,
      wall: HALL_PALETTE.wall,
      glass: HALL_PALETTE.glass,
    }),
  ]);
}
