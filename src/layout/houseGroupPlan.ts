import type { Building } from "./Building";
import type { Rect } from "./Rect";

export const HOUSE_GROUP_PLOT = { width: 60, depth: 50 };

/**
 * One house group's buildings on a 60 × 50 m plot, about 32 m² per resident.
 * Each home is one cluster flat of about 400 m² of floor space for about 12 people.
 * Positions are relative to the plot's centre, with the street side toward +z.
 */
export const HOUSE_GROUP_PLAN = [
  { x: -20.5, z: -19.5, width: 18, depth: 11, storeys: 2, use: "home" },
  { x: -3, z: -19.5, width: 12, depth: 11, storeys: 3, use: "home" },
  { x: 14.5, z: -19.5, width: 18, depth: 11, storeys: 2, use: "home" },
  { x: -24, z: -3, width: 11, depth: 18, storeys: 2, use: "home" },
  { x: 24, z: -5, width: 11, depth: 12, storeys: 3, use: "home" },
  { x: -23.5, z: 19.5, width: 12, depth: 11, storeys: 3, use: "home" },
  { x: -6.5, z: 19.5, width: 18, depth: 11, storeys: 2, use: "home" },
  { x: 18, z: 18, width: 24, depth: 14, storeys: 1, use: "commonHouse" },
] satisfies Building[];

export const COURTYARD_PLAN = {
  x: 0,
  z: 0,
  width: 37,
  depth: 28,
} satisfies Rect;
