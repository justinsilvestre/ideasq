import { eaveHeightOf } from "../../layout/eaveHeightOf";
import {
  CREAM_PALETTE,
  frontDoor,
  storeyWindows,
  walls,
  windows,
} from "./buildingParts";
import type { Shape } from "./genericModel";
import { DOOR_COLOUR } from "./genericModel";
import { box, column, mergeParts } from "./modelParts";
import { gabledRoof, hippedRoof, sawtoothRoof } from "./roofParts";

const AWNING_STRIPES = ["#f2efe6", "#c8553d"];
const VERANDA_ROOF_COLOUR = "#c9d8c0";
const SHOPFRONT_HEIGHT_M = 2.8;

/** Returns a striped awning `length` metres long over the front of a building `depth` metres deep. */
function awning(length: number, depth: number, y: number) {
  const stripeWidth = 1.5;
  const count = Math.floor(length / stripeWidth);
  return Array.from({ length: count }, (_, index) =>
    box(
      [stripeWidth, 0.15, 2.4],
      [
        -(count * stripeWidth) / 2 + stripeWidth * (index + 0.5),
        y,
        depth / 2 + 1.2,
      ],
      AWNING_STRIPES[index % 2] ?? "#ffffff",
    ),
  );
}

/**
 * Builds a specialist store: a hall with a glazed shopfront under a striped awning,
 * a coloured sign band above it, and a gabled roof.
 */
export function specialistStoreModel(shape: Shape, roofColour: string) {
  const { width, depth } = shape;
  const y = eaveHeightOf(shape) + 1.4;
  return mergeParts([
    ...walls(width, depth, y, CREAM_PALETTE),
    box(
      [width - 3, SHOPFRONT_HEIGHT_M, 0.2],
      [0, 0.4 + SHOPFRONT_HEIGHT_M / 2, depth / 2],
      CREAM_PALETTE.glass,
    ),
    box([3, 2.6, 0.3], [0, 1.5, depth / 2 + 0.05], DOOR_COLOUR),
    box([width - 3, 1.1, 0.3], [0, y - 1.1, depth / 2 + 0.1], roofColour),
    ...awning(width - 4, depth, SHOPFRONT_HEIGHT_M + 0.8),
    ...windows(width, depth, storeyWindows(1, 4), CREAM_PALETTE.glass, [
      "left",
      "right",
    ]),
    ...gabledRoof({ width, depth, y }, 3, 1, {
      roof: roofColour,
      wall: CREAM_PALETTE.wall,
    }),
  ]);
}

/** Builds a store's repair workshop: a small hall under a sawtooth roof with a roller door in its front. */
export function storeRepairShopModel(shape: Shape, roofColour: string) {
  const { width, depth } = shape;
  const y = eaveHeightOf(shape) + 0.8;
  return mergeParts([
    ...walls(width, depth, y, CREAM_PALETTE),
    box([5, 3.4, 0.3], [-width / 4, 1.9, depth / 2], "#d98b3a"),
    frontDoor(depth, width / 4, [1.6, 2.4], DOOR_COLOUR),
    ...windows(width, depth, storeyWindows(1, 3), CREAM_PALETTE.glass, [
      "back",
      "left",
      "right",
    ]),
    ...sawtoothRoof({ width, depth, y }, 2, 2.2, {
      roof: roofColour,
      wall: CREAM_PALETTE.wall,
      glass: CREAM_PALETTE.glass,
    }),
  ]);
}

const LANTERN_COLOUR = "#2f8f9d";
const CRATE_COLOURS = ["#e0a63c", "#7fb85a", "#c8553d"];

/**
 * Builds a neighbourhood's distribution centre: a market hall with a glazed lantern on its roof that marks it from afar,
 * and a veranda over stalls of crates along its front.
 */
export function distributionCentreModel(shape: Shape, roofColour: string) {
  const { width, depth } = shape;
  const y = eaveHeightOf(shape) + 0.6;
  const front = depth / 2;
  const postXs = [-1, -0.5, 0, 0.5, 1].map((t) => (t * (width - 1)) / 2);
  return mergeParts([
    ...walls(width, depth, y, CREAM_PALETTE),
    ...windows(
      width,
      depth,
      { ...storeyWindows(1, 2.8), height: 2.4, rowHeights: [1.8] },
      CREAM_PALETTE.glass,
    ),
    box([3, 2.6, 0.3], [0, 1.5, front + 0.05], DOOR_COLOUR),
    box([width, 0.3, 3], [0, 0.15, front + 1.5], "#e6d2ad"),
    ...postXs.map((x) => column(0.14, 3.2, [x, 0, front + 2.7], "#f3e6cf")),
    box([width + 0.4, 0.2, 3.4], [0, 3.3, front + 1.6], VERANDA_ROOF_COLOUR),
    ...crates(width, front + 1.6),
    ...hippedRoof({ width, depth, y }, 0.36, 1.2, roofColour),
    box([6, 1.6, 6], [0, y + 3.6, 0], LANTERN_COLOUR),
    ...hippedRoof({ width: 7, depth: 7, y: y + 4.4 }, 0.5, 0.3, roofColour),
  ]);
}

function crates(width: number, z: number) {
  return [-0.32, -0.12, 0.2, 0.36].map((t, index) =>
    box(
      [1.4, 0.8, 1],
      [t * width, 0.7, z],
      CRATE_COLOURS[index % CRATE_COLOURS.length] ?? "#e0a63c",
    ),
  );
}
