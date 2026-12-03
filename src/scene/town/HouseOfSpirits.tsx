import { useMemo } from "react";
import { ExtrudeGeometry, Shape } from "three";
import {
  houseOfSpiritsRooms,
  ROOM_SPAN,
  silenceRoomRadius,
} from "../../layout/houseOfSpiritsRooms";
import { HOUSE_OF_SPIRITS_RADIUS_M } from "../../layout/townDimensions";

const ROOM_STYLES = {
  large: { height: 12, color: "#8f86c4" },
  small: { height: 6, color: "#6fae8f" },
  open: { height: 8, color: "#b8b2a6" },
};

const SILENCE_HEIGHT_M = 14;

/**
 * Draws the House of Spirits after the art/culture group's diagram:
 * twelve rooms of 30° each around a round central room of silence.
 */
export function HouseOfSpirits() {
  const rooms = useMemo(
    () => houseOfSpiritsRooms(HOUSE_OF_SPIRITS_RADIUS_M),
    [],
  );
  const silenceRadius = silenceRoomRadius(HOUSE_OF_SPIRITS_RADIUS_M);
  return (
    <group>
      {rooms.map((room) => (
        <RoomWedge key={room.name} room={room} />
      ))}
      <mesh position-y={SILENCE_HEIGHT_M / 2}>
        <cylinderGeometry
          args={[silenceRadius, silenceRadius, SILENCE_HEIGHT_M, 32]}
        />
        <meshStandardMaterial color="#f4efe4" />
      </mesh>
      <mesh position-y={SILENCE_HEIGHT_M}>
        <sphereGeometry
          args={[silenceRadius, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2]}
        />
        <meshStandardMaterial color="#e6d8b8" />
      </mesh>
    </group>
  );
}

function RoomWedge({
  room,
}: {
  room: ReturnType<typeof houseOfSpiritsRooms>[number];
}) {
  const style = ROOM_STYLES[room.kind];
  const geometry = useMemo(
    () => wedgeGeometry(room, style.height),
    [room, style.height],
  );
  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial color={style.color} />
    </mesh>
  );
}

/** Builds a solid ring segment, standing on the ground, between the room's inner and outer radii. */
function wedgeGeometry(
  room: { centreAngle: number; innerRadius: number; outerRadius: number },
  height: number,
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
  });
  geometry.rotateX(-Math.PI / 2);
  return geometry;
}
