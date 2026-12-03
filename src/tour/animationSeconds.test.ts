import { describe, expect, it } from "vitest";
import { animationSeconds } from "./animationSeconds";

describe("animationSeconds", () => {
  it("advances by the whole time an ordinary frame took", () => {
    expect(animationSeconds(1 / 60)).toBe(1 / 60);
  });

  it("advances by no more than a fifteenth of a second after a stalled frame", () => {
    expect(animationSeconds(0.5)).toBeCloseTo(1 / 15);
  });
});
