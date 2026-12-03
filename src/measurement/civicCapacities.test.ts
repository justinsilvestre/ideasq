import { describe, expect, it } from "vitest";
import {
  communityKitchenAreaNeeded,
  kindergartenPlaySpaceNeeded,
  measureCivicCapacities,
  schoolFloorAreaNeeded,
} from "./civicCapacities";
import { PLAN_FIGURES } from "./planFigures";

describe("measureCivicCapacities", () => {
  it("gives the school the floor area its 1,030 pupils need", () => {
    expect(measureCivicCapacities().schoolFloorAreaM2).toBeGreaterThanOrEqual(
      schoolFloorAreaNeeded(),
    );
  });

  it("gives the kindergarten about 1,500 m² of indoor play space", () => {
    expect(measureCivicCapacities().kindergartenIndoorPlayM2).toBeCloseTo(
      kindergartenPlaySpaceNeeded().indoorM2,
      -2,
    );
  });

  it("gives the kindergarten the outdoor play space its 521 children need", () => {
    expect(
      measureCivicCapacities().kindergartenOutdoorPlayM2,
    ).toBeGreaterThanOrEqual(kindergartenPlaySpaceNeeded().outdoorM2);
  });

  it("gives the hospital floor area for its 51 beds", () => {
    expect(measureCivicCapacities().hospitalBeds).toBeGreaterThanOrEqual(
      PLAN_FIGURES.hospitalBeds,
    );
  });

  it("holds all 10,000 residents on the gathering ground at no more than 2 people per m²", () => {
    expect(
      measureCivicCapacities().gatheringCapacity.packed,
    ).toBeGreaterThanOrEqual(PLAN_FIGURES.population);
  });

  it("seats about 330 in each meeting hall", () => {
    expect(measureCivicCapacities().meetingHallSeats).toBeGreaterThanOrEqual(
      PLAN_FIGURES.meetingHallSeats,
    );
  });

  it("gives each common house room for a hall seating the whole house group and its kitchen", () => {
    expect(measureCivicCapacities().commonHouseFloorM2).toBeGreaterThanOrEqual(
      communityKitchenAreaNeeded(),
    );
  });
});

describe("communityKitchenAreaNeeded", () => {
  it("adds 0.9 m² per seat, 0.08 m² per diner and 30 m² of kitchen for 96 people", () => {
    expect(communityKitchenAreaNeeded()).toBeCloseTo(96 * 0.98 + 30);
  });
});
