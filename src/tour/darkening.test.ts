import { describe, expect, it } from "vitest";
import { NO_DARKENING, stepDarkening } from "./darkening";

const COURT = ["court"];
const POLICE = ["police"];

describe("stepDarkening", () => {
  describe("when nothing is featured yet", () => {
    it("features the requested models at once", () => {
      expect(stepDarkening(NO_DARKENING, COURT, 0.1).featured).toBe(COURT);
    });
  });

  describe("while the requested models are featured", () => {
    it("darkens the rest of the scene gradually", () => {
      expect(
        stepDarkening({ featured: COURT, level: 0 }, COURT, 0.1).level,
      ).toSatisfy((level: number) => level > 0 && level < 1);
    });

    it("darkens no further than fully", () => {
      expect(
        stepDarkening({ featured: COURT, level: 0.99 }, COURT, 10).level,
      ).toBe(1);
    });
  });

  describe("when other models are requested", () => {
    it("lightens the scene first", () => {
      const step = stepDarkening({ featured: COURT, level: 1 }, POLICE, 0.1);
      expect(step).toEqual({ featured: COURT, level: expect.any(Number) });
    });

    it("lightens it gradually", () => {
      expect(
        stepDarkening({ featured: COURT, level: 1 }, POLICE, 0.1).level,
      ).toBeLessThan(1);
    });

    it("switches to them once the scene is light", () => {
      expect(
        stepDarkening({ featured: COURT, level: 0.01 }, POLICE, 0.1),
      ).toEqual({ featured: POLICE, level: 0 });
    });

    it("treats a list with the same names as the same models", () => {
      expect(
        stepDarkening({ featured: COURT, level: 1 }, ["court"], 0.1).featured,
      ).toBe(COURT);
    });
  });

  describe("when nothing is requested", () => {
    it("lightens the scene until it is clear", () => {
      expect(stepDarkening({ featured: COURT, level: 0.01 }, [], 0.1)).toEqual({
        featured: [],
        level: 0,
      });
    });
  });

  describe("when no time is taken for fades", () => {
    it("switches at once", () => {
      expect(
        stepDarkening({ featured: COURT, level: 1 }, POLICE, Infinity),
      ).toEqual({ featured: POLICE, level: 0 });
    });
  });
});
