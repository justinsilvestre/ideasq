import { useMemo } from "react";
import { CylinderGeometry, SphereGeometry } from "three";
import { eaveHeightOf } from "../../layout/eaveHeightOf";
import {
  PARLIAMENT_CHAMBER,
  PARLIAMENT_PORCH,
  PARLIAMENT_SITE,
  PARLIAMENT_WINGS,
} from "../../layout/parliamentPlan";
import type { Palette } from "../models/buildingParts";
import { storeyWindows, walls, windows } from "../models/buildingParts";
import { box, column, mergeParts, part, pediment } from "../models/modelParts";
import { MODEL_MATERIAL } from "../models/modelMaterial";
import { flatRoof } from "../models/roofParts";

const PALETTE = {
  wall: "#f2ede3",
  trim: "#fffaf2",
  glass: "#566a78",
  plinth: "#d8cfbb",
} satisfies Palette;

const FLAG_COLOUR = "#2f8f9d";
const DOME_COLOUR = "#6f9aa8";
const WING_ROOF_COLOUR = "#8796a0";
const PODIUM_M = 1.2;
const LINTEL_HEIGHT_M = 1.4;
const STEP_COUNT = 5;
const STEP_DEPTH_M = 0.6;

const { radius, wallHeight } = PARLIAMENT_CHAMBER;
const PORCH = PARLIAMENT_PORCH;

/**
 * Draws the parliament: a round, domed chamber between two wings, raised on a podium,
 * with a pedimented, columned porch and broad steps facing the square.
 */
export function Parliament() {
  const geometry = useMemo(() => parliamentGeometry(), []);
  return (
    <mesh
      name="parliament"
      geometry={geometry}
      material={MODEL_MATERIAL}
      position={[PARLIAMENT_SITE.x, 0.9, PARLIAMENT_SITE.z]}
      castShadow
      receiveShadow
    />
  );
}

function parliamentGeometry() {
  return mergeParts([
    ...chamberParts(),
    ...PARLIAMENT_WINGS.flatMap(wingParts),
    ...porchParts(),
  ]);
}

function chamberParts() {
  const drum = new CylinderGeometry(radius, radius, wallHeight, 48);
  const windowBand = new CylinderGeometry(
    radius + 0.05,
    radius + 0.05,
    2.2,
    48,
    1,
    true,
  );
  const cornice = new CylinderGeometry(radius + 0.6, radius + 0.6, 0.8, 48);
  const dome = new SphereGeometry(
    radius * 0.94,
    40,
    14,
    0,
    Math.PI * 2,
    0,
    Math.PI / 2,
  );
  const lantern = new CylinderGeometry(1.3, 1.6, 2.6, 16);
  return [
    part(drum, PALETTE.wall, [0, wallHeight / 2, 0]),
    part(windowBand, PALETTE.glass, [0, wallHeight - 3.4, 0]),
    part(cornice, PALETTE.trim, [0, wallHeight - 0.4, 0]),
    part(dome, DOME_COLOUR, [0, wallHeight, 0]),
    part(lantern, PALETTE.trim, [0, wallHeight + radius * 0.94 + 1.2, 0]),
  ];
}

function wingParts(wing: (typeof PARLIAMENT_WINGS)[number]) {
  const { width, depth } = wing;
  const y = eaveHeightOf(wing) + PODIUM_M;
  return [
    box([width + 2, PODIUM_M, depth + 2], [0, PODIUM_M / 2, 0], PALETTE.plinth),
    ...walls(width, depth, y, PALETTE),
    ...windows(
      width,
      depth,
      { ...storeyWindows(wing.storeys, 2.8), rowHeights: [3.1, 6.3] },
      PALETTE.glass,
    ),
    ...flatRoof(
      { width, depth, y },
      { roof: WING_ROOF_COLOUR, parapet: PALETTE.trim },
    ),
  ].map((piece) => piece.translate(wing.x, 0, wing.z));
}

function porchParts() {
  const columnHeight = PORCH.columnHeight;
  const lintelY = PODIUM_M + columnHeight + LINTEL_HEIGHT_M / 2;
  const top = lintelY + LINTEL_HEIGHT_M / 2;
  const front = PORCH.z + PORCH.depth / 2;
  const spacing = (PORCH.width - 2) / (PORCH.columnCount - 1);
  return [
    box(
      [PORCH.width + 4, PODIUM_M, PORCH.depth + 3],
      [0, PODIUM_M / 2, PORCH.z],
      PALETTE.plinth,
    ),
    ...Array.from({ length: PORCH.columnCount }, (_, index) =>
      column(
        0.6,
        columnHeight,
        [-PORCH.width / 2 + 1 + index * spacing, PODIUM_M, PORCH.z + 1],
        PALETTE.trim,
      ),
    ),
    box(
      [PORCH.width, LINTEL_HEIGHT_M, PORCH.depth],
      [0, lintelY, PORCH.z],
      PALETTE.plinth,
    ),
    pediment(
      [PORCH.width + 0.6, 3.4, PORCH.depth + 0.4],
      [0, top, PORCH.z],
      PALETTE.trim,
    ),
    ...Array.from({ length: STEP_COUNT }, (_, index) => {
      const height = (PODIUM_M * (STEP_COUNT - index)) / STEP_COUNT;
      return box(
        [PORCH.width + 10, height, STEP_DEPTH_M],
        [0, height / 2, front + 1.5 + (index + 0.5) * STEP_DEPTH_M],
        PALETTE.plinth,
      );
    }),
    ...[-1, 1].flatMap((side) => {
      const x = side * (PORCH.width / 2 + 7);
      return [
        column(0.12, 14, [x, 0, front + 4], "#c4c9cf"),
        box([0.05, 1.6, 2.6], [x, 13, front + 5.3], FLAG_COLOUR),
      ];
    }),
  ];
}
