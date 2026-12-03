import { RoundedBox } from "@react-three/drei";
import type { House } from "../layout/splitIntoHouses";

const WALL_COLORS = [
  "#f3dcc0",
  "#f6e8cf",
  "#ecc9a8",
  "#f1d4b8",
  "#e9d8b4",
  "#f4e1d2",
  "#dfe3c8",
];

const SHUTTER_COLORS = ["#8fb8b0", "#a7c0d8", "#b7c98f", "#d9a58c", "#9fb6a0"];

const STOREY_M = 3.2;
const WINDOW_SPACING_M = 3.2;
const WINDOW_WIDTH_M = 1.1;
const WINDOW_HEIGHT_M = 2.2;

/** Draws one section of a building: softened walls with tall windows flanked by open louvred shutters. */
export function HouseModel({ house }: { house: House }) {
  return (
    <group position={[house.x, 0, house.z]} rotation-y={house.rotation}>
      <RoundedBox
        args={[house.width - 0.25, house.height, house.depth]}
        radius={0.45}
        smoothness={3}
        position-y={house.height / 2}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color={pick(WALL_COLORS, house.tone)} />
      </RoundedBox>
      <Windows house={house} side={1} />
      <Windows house={house} side={-1} />
    </group>
  );
}

/** Places a row of windows on each storey of one long face of the house. */
function Windows({ house, side }: { house: House; side: 1 | -1 }) {
  const columnCount = Math.max(1, Math.floor(house.width / WINDOW_SPACING_M));
  const storeyCount = Math.floor(house.height / STOREY_M);
  const firstX = -((columnCount - 1) * WINDOW_SPACING_M) / 2;
  const shutterColor = pick(SHUTTER_COLORS, house.tone * 5.3);
  return Array.from({ length: storeyCount * columnCount }, (_, index) => (
    <ShutteredWindow
      key={index}
      x={firstX + (index % columnCount) * WINDOW_SPACING_M}
      y={
        Math.floor(index / columnCount) * STOREY_M +
        0.4 +
        WINDOW_HEIGHT_M / 2 +
        0.3
      }
      z={side * (house.depth / 2 + 0.02)}
      shutterColor={shutterColor}
    />
  ));
}

function ShutteredWindow({
  x,
  y,
  z,
  shutterColor,
}: {
  x: number;
  y: number;
  z: number;
  shutterColor: string;
}) {
  const shutterOffset = WINDOW_WIDTH_M / 2 + 0.3;
  return (
    <group position={[x, y, z]}>
      <mesh>
        <boxGeometry args={[WINDOW_WIDTH_M, WINDOW_HEIGHT_M, 0.15]} />
        <meshStandardMaterial color="#5f7383" />
      </mesh>
      {[-shutterOffset, shutterOffset].map((shutterX) => (
        <mesh key={shutterX} position-x={shutterX}>
          <boxGeometry args={[0.55, WINDOW_HEIGHT_M, 0.2]} />
          <meshStandardMaterial color={shutterColor} />
        </mesh>
      ))}
    </group>
  );
}

function pick<T>(items: T[], fraction: number) {
  return items[Math.floor((fraction % 1) * items.length)] ?? (items[0] as T);
}
