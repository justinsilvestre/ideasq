import { describe, expect, it } from "vitest";
import { bermSection, bermTaper } from "./spaceshipBerm";

const PEBBLE = { diameter: 100, height: 40, exponent: 3 };

describe("bermTaper", () => {
  it("is zero straight ahead", () => {
    expect(bermTaper(0, 0.2, 0.3)).toBe(0);
  });

  it("is zero at the edge of the opening", () => {
    expect(bermTaper(-0.2, 0.2, 0.3)).toBe(0);
  });

  it("is one behind the ship", () => {
    expect(bermTaper(Math.PI, 0.2, 0.3)).toBe(1);
  });

  it("is one just beyond the fade, measured the long way round", () => {
    expect(bermTaper(Math.PI * 2 - 0.6, 0.2, 0.3)).toBe(1);
  });

  it("is half way up halfway through the fade", () => {
    expect(bermTaper(0.35, 0.2, 0.3)).toBeCloseTo(0.5);
  });
});

describe("bermSection", () => {
  const section = bermSection(PEBBLE, 1, 8);

  it("starts on the hull, a fifth of the way up", () => {
    expect(section[0]?.y).toBeCloseTo(8);
  });

  it("ends on the ground", () => {
    expect(section.at(-1)?.y).toBe(0);
  });

  it("reaches out beyond the rim", () => {
    expect(section.at(-1)?.x).toBeGreaterThan(50);
  });

  it("lies flat when fully tapered", () => {
    expect(Math.max(...bermSection(PEBBLE, 0, 8).map(({ y }) => y))).toBe(0);
  });
});
