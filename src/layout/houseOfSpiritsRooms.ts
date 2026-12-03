type RoomKind = "large" | "small" | "open";

/**
 * The rooms of the art/culture group's diagram, clockwise from the north,
 * with how far each reaches from the centre of the diagram in its own pixels.
 */
const DIAGRAM_ROOMS = [
  { name: "Catholic church", kind: "large", reach: 410 },
  { name: "Synagogue", kind: "small", reach: 175 },
  { name: "Orthodox church", kind: "large", reach: 360 },
  { name: "Hindu temple", kind: "small", reach: 175 },
  { name: "Mosque", kind: "large", reach: 250 },
  { name: "Cem room", kind: "small", reach: 175 },
  { name: "Secular celebration hall", kind: "large", reach: 380 },
  { name: "Buddhist room", kind: "small", reach: 175 },
  { name: "Protestant church", kind: "large", reach: 300 },
  { name: "Gurdwara", kind: "small", reach: 175 },
  { name: "Open hall", kind: "open", reach: 210 },
  { name: "Open room", kind: "open", reach: 205 },
] satisfies { name: string; kind: RoomKind; reach: number }[];

const DIAGRAM_INNER_REACH = 95;
const DIAGRAM_SILENCE_REACH = 80;
const NORTH = (3 * Math.PI) / 2;
const ROOM_ANGLE = Math.PI / 6;

/** Each room's walls span 26° of its 30°, leaving gaps between rooms as in the diagram. */
export const ROOM_SPAN = (26 / 180) * Math.PI;

/**
 * Returns the House of Spirits' twelve rooms and central room of silence,
 * scaled from the diagram so that the largest room reaches `outerRadius` metres.
 * Angles are measured from east toward south, and each room spans 30° including the gaps beside it.
 */
export function houseOfSpiritsRooms(outerRadius: number) {
  const scale = outerRadius / Math.max(...DIAGRAM_ROOMS.map((r) => r.reach));
  return DIAGRAM_ROOMS.map((room, index) => ({
    name: room.name,
    kind: room.kind,
    centreAngle: NORTH + index * ROOM_ANGLE,
    innerRadius: DIAGRAM_INNER_REACH * scale,
    outerRadius: room.reach * scale,
  }));
}

/** Returns the radius of the central room of silence, at the same scale as the rooms. */
export function silenceRoomRadius(outerRadius: number) {
  const largestReach = Math.max(...DIAGRAM_ROOMS.map((r) => r.reach));
  return (DIAGRAM_SILENCE_REACH / largestReach) * outerRadius;
}
