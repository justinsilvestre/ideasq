export type BuildingUse =
  "home" | "commonHouse" | "hall" | "workshop" | "clinic" | "distribution";

/** A building's footprint, centred at `x` and `z`, in metres with x running east and z running south. */
export type Building = {
  x: number;
  z: number;
  width: number;
  depth: number;
  storeys: number;
  use: BuildingUse;
};
