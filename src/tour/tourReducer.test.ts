import { describe, expect, it } from "vitest";
import { tourReducer } from "./tourReducer";

const IDS = ["overview", "court", "police"];

describe("tourReducer", () => {
  describe("when moving on", () => {
    it("shows the next stop", () => {
      expect(tourReducer({ index: 0 }, { type: "next", ids: IDS })).toEqual({
        index: 1,
      });
    });

    it("stays at the last stop", () => {
      expect(tourReducer({ index: 2 }, { type: "next", ids: IDS })).toEqual({
        index: 2,
      });
    });
  });

  describe("when moving back", () => {
    it("shows the previous stop", () => {
      expect(tourReducer({ index: 2 }, { type: "previous", ids: IDS })).toEqual(
        { index: 1 },
      );
    });

    it("stays at the first stop", () => {
      expect(tourReducer({ index: 0 }, { type: "previous", ids: IDS })).toEqual(
        { index: 0 },
      );
    });
  });

  describe("when jumping to a stop by id", () => {
    it("shows that stop", () => {
      expect(
        tourReducer({ index: 0 }, { type: "show", id: "police", ids: IDS }),
      ).toEqual({ index: 2 });
    });

    it("keeps the current stop when the id is unknown", () => {
      const state = { index: 1 };
      expect(tourReducer(state, { type: "show", id: "zoo", ids: IDS })).toBe(
        state,
      );
    });

    it("keeps the same state object when the stop is already shown", () => {
      const state = { index: 1 };
      expect(tourReducer(state, { type: "show", id: "court", ids: IDS })).toBe(
        state,
      );
    });
  });
});
