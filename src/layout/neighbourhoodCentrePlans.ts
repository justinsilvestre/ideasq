import type { Building } from "./Building";

type BuildingPlan = Omit<Building, "x" | "z">;

/** A double-height hall seating about 330 at 1 m² each. */
export const MEETING_HALL_PLAN = {
  width: 22,
  depth: 15,
  storeys: 2,
  use: "hall",
} satisfies BuildingPlan;

export const WORKSHOPS_PLAN = {
  width: 36,
  depth: 10,
  storeys: 1,
  use: "workshop",
} satisfies BuildingPlan;

export const CLINIC_PLAN = {
  width: 16,
  depth: 12,
  storeys: 1,
  use: "clinic",
} satisfies BuildingPlan;

/** Counters for groceries and everyday necessities, and a pharmacy. */
export const DISTRIBUTION_CENTRE_PLAN = {
  width: 18,
  depth: 18,
  storeys: 1,
  use: "distribution",
} satisfies BuildingPlan;
