import { describe, expect, it } from "vitest";
import type { RouteId } from "./tourHash";
import { tourReducer } from "./tourReducer";

const IDS = ["overview", "court", "police"];

const PLACE_IDS = ["square", "school", "lake"];

function atStop(index: number, route: RouteId = "tour") {
  return { route, index, isExploring: false };
}

const EXPLORING = { route: "tour" as RouteId, index: 0, isExploring: true };

describe("tourReducer", () => {
  describe("when moving on", () => {
    it("shows the next stop", () => {
      expect(tourReducer(atStop(0), { type: "next", ids: IDS })).toEqual(
        atStop(1),
      );
    });

    it("stays at the last stop", () => {
      expect(tourReducer(atStop(2), { type: "next", ids: IDS })).toEqual(
        atStop(2),
      );
    });
  });

  describe("when moving back", () => {
    it("shows the previous stop", () => {
      expect(tourReducer(atStop(2), { type: "previous", ids: IDS })).toEqual(
        atStop(1),
      );
    });

    it("stays at the first stop", () => {
      expect(tourReducer(atStop(0), { type: "previous", ids: IDS })).toEqual(
        atStop(0),
      );
    });
  });

  describe("when jumping to a stop by id", () => {
    it("shows that stop", () => {
      expect(
        tourReducer(atStop(0), {
          type: "show",
          route: "tour",
          id: "police",
          ids: IDS,
        }),
      ).toEqual(atStop(2));
    });

    it("keeps the current stop when the id is unknown", () => {
      const state = atStop(1);
      expect(
        tourReducer(state, {
          type: "show",
          route: "tour",
          id: "zoo",
          ids: IDS,
        }),
      ).toBe(state);
    });

    it("keeps the same state object when the stop is already shown", () => {
      const state = atStop(1);
      expect(
        tourReducer(state, {
          type: "show",
          route: "tour",
          id: "court",
          ids: IDS,
        }),
      ).toBe(state);
    });
  });

  describe("when jumping to a place on another route", () => {
    it("shows that place", () => {
      expect(
        tourReducer(atStop(2), {
          type: "show",
          route: "places",
          id: "school",
          ids: PLACE_IDS,
        }),
      ).toEqual(atStop(1, "places"));
    });

    it("then moves on along that route", () => {
      expect(
        tourReducer(atStop(1, "places"), { type: "next", ids: PLACE_IDS }),
      ).toEqual(atStop(2, "places"));
    });
  });

  describe("when exploring freely", () => {
    it("returns to the overview without the tour", () => {
      expect(tourReducer(atStop(2), { type: "explore" })).toEqual(EXPLORING);
    });

    it("rejoins the tour at the first building on moving on", () => {
      expect(tourReducer(EXPLORING, { type: "next", ids: IDS })).toEqual(
        atStop(1),
      );
    });

    it("rejoins the tour at the overview on moving back", () => {
      expect(tourReducer(EXPLORING, { type: "previous", ids: IDS })).toEqual(
        atStop(0),
      );
    });

    it("rejoins the tour at the overview when it is chosen", () => {
      expect(
        tourReducer(EXPLORING, {
          type: "show",
          route: "tour",
          id: "overview",
          ids: IDS,
        }),
      ).toEqual(atStop(0));
    });
  });
});
