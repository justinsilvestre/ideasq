import { useMemo } from "react";
import type { BufferGeometry } from "three";
import {
  BoxGeometry,
  CylinderGeometry,
  ExtrudeGeometry,
  Shape,
  SphereGeometry,
} from "three";
import {
  houseOfSpiritsRooms,
  ROOM_SPAN,
  silenceRoomRadius,
} from "../../layout/houseOfSpiritsRooms";
import { HOUSE_OF_SPIRITS_RADIUS_M } from "../../layout/townDimensions";
import { mergeParts, part } from "../models/modelParts";
import { MODEL_MATERIAL } from "../models/modelMaterial";

type Room = ReturnType<typeof houseOfSpiritsRooms>[number];

/** Each kind of room: the height of its outer wall, how much its roof rises toward the centre, and the roof's colour. */
const ROOM_STYLES = {
  large: { height: 11, rise: 3, roof: "#8f86c4" },
  small: { height: 5.5, rise: 1.5, roof: "#6fae8f" },
  open: { height: 7.5, rise: 2, roof: "#b8a98c" },
};

const WALL_COLOUR = "#f3ebdc";
const PLINTH_COLOUR = "#d9ccb0";
const DOOR_COLOUR = "#7a5a3c";
const GLASS_COLOUR = "#5f7383";
const DOME_COLOUR = "#e8d6a6";
const SILENCE_HEIGHT_M = 18;
const PLINTH_M = 0.5;

/**
 * Draws the House of Spirits after the art/culture group's diagram:
 * twelve rooms of 30° each, whose roofs rise toward a round, domed central room of silence.
 * Each room has its own door facing outward.
 */
export function HouseOfSpirits() {
  const geometry = useMemo(() => houseOfSpiritsGeometry(), []);
  return (
    <mesh
      geometry={geometry}
      material={MODEL_MATERIAL}
      position-y={0.9}
      castShadow
      receiveShadow
    />
  );
}

function houseOfSpiritsGeometry() {
  const rooms = houseOfSpiritsRooms(HOUSE_OF_SPIRITS_RADIUS_M);
  return mergeParts([
    ...rooms.flatMap(roomParts),
    ...silenceRoomParts(silenceRoomRadius(HOUSE_OF_SPIRITS_RADIUS_M)),
  ]);
}

function roomParts(room: Room) {
  const style = ROOM_STYLES[room.kind];
  const plinth = { ...room, outerRadius: room.outerRadius + 0.8 };
  const openings = [
    opening(room, 0, [2.2, 3.2], DOOR_COLOUR),
    ...(room.kind === "large"
      ? [-1, 1].map((side) =>
          opening(room, side * 3.4, [1.2, 5], GLASS_COLOUR, 2.4),
        )
      : []),
  ];
  return [
    wedge(plinth, PLINTH_M, 0, PLINTH_COLOUR, PLINTH_COLOUR),
    wedge(room, style.height, style.rise, WALL_COLOUR, style.roof),
    ...openings,
  ];
}

/**
 * Builds a solid ring segment standing on the ground between a room's inner and outer radii,
 * `height` metres tall at its outer wall and rising by `rise` toward its inner wall.
 * Upward-facing faces take the colour `top`.
 */
function wedge(
  room: { centreAngle: number; innerRadius: number; outerRadius: number },
  height: number,
  rise: number,
  wall: string,
  top: string,
) {
  const start = room.centreAngle - ROOM_SPAN / 2;
  const end = room.centreAngle + ROOM_SPAN / 2;
  // The shape is drawn in the xy plane with y = −z, so that it lies on the ground once turned upright.
  const shape = new Shape();
  shape.absarc(0, 0, room.outerRadius, -start, -end, true);
  shape.absarc(0, 0, room.innerRadius, -end, -start, false);
  const geometry = new ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: false,
    curveSegments: 6,
  }).rotateX(-Math.PI / 2);
  slopeTop(geometry, room, rise);
  return colourTopFaces(part(geometry, wall), top);
}

/** Raises the top of a wedge toward the centre, so that its roof slopes down to the outer wall. */
function slopeTop(
  geometry: BufferGeometry,
  room: { innerRadius: number; outerRadius: number },
  rise: number,
) {
  const positions = geometry.getAttribute("position");
  const top = Math.max(
    ...Array.from(positions.array).filter((_, i) => i % 3 === 1),
  );
  for (let index = 0; index < positions.count; index++) {
    if (positions.getY(index) < top - 0.01) continue;
    const radius = Math.hypot(positions.getX(index), positions.getZ(index));
    const towardCentre =
      (room.outerRadius - radius) / (room.outerRadius - room.innerRadius);
    positions.setY(index, top + rise * towardCentre);
  }
  geometry.computeVertexNormals();
}

/** Recolours every triangle that faces mostly upward. */
function colourTopFaces(geometry: BufferGeometry, colour: string) {
  const normals = geometry.getAttribute("normal");
  const colours = geometry.getAttribute("color");
  const roof = part(new BoxGeometry(), colour).getAttribute("color");
  for (let index = 0; index < normals.count; index++) {
    if (normals.getY(index) > 0.5)
      colours.setXYZ(index, roof.getX(0), roof.getY(0), roof.getZ(0));
  }
  return geometry;
}

/**
 * Returns a door or window set in a room's outer wall, `offset` metres along the wall from its middle,
 * with its sill `sill` metres above the plinth.
 */
function opening(
  room: Room,
  offset: number,
  [width, height]: [number, number],
  colour: string,
  sill = 0,
) {
  const angle = room.centreAngle + offset / room.outerRadius;
  const facing = Math.atan2(Math.cos(angle), Math.sin(angle));
  const geometry = new BoxGeometry(width, height, 0.4).rotateY(facing);
  return part(geometry, colour, [
    Math.cos(angle) * room.outerRadius,
    PLINTH_M + sill + height / 2,
    Math.sin(angle) * room.outerRadius,
  ]);
}

function silenceRoomParts(radius: number) {
  const drum = new CylinderGeometry(radius, radius, SILENCE_HEIGHT_M, 32);
  const band = new CylinderGeometry(
    radius + 0.1,
    radius + 0.1,
    1.4,
    32,
    1,
    true,
  );
  const ring = new CylinderGeometry(radius + 0.5, radius + 0.5, 0.5, 32);
  const dome = new SphereGeometry(
    radius + 0.2,
    24,
    10,
    0,
    Math.PI * 2,
    0,
    Math.PI / 2,
  );
  const lantern = new CylinderGeometry(0.9, 1.1, 1.8, 12);
  return [
    part(drum, WALL_COLOUR, [0, SILENCE_HEIGHT_M / 2, 0]),
    part(band, GLASS_COLOUR, [0, SILENCE_HEIGHT_M - 2, 0]),
    part(ring, "#fffaf0", [0, SILENCE_HEIGHT_M - 0.25, 0]),
    part(dome, DOME_COLOUR, [0, SILENCE_HEIGHT_M, 0]),
    part(lantern, "#fffaf0", [0, SILENCE_HEIGHT_M + radius + 0.9, 0]),
  ];
}
