import { describe, expect, it } from "vitest";
import { ribbonOutline } from "./ribbonOutline";

describe("ribbonOutline", () => {
  it("returns two edge points for every centre point", () => {
    expect(
      ribbonOutline(
        [
          [0, 0],
          [10, 0],
          [20, 5],
        ],
        4,
      ),
    ).toHaveLength(3);
  });

  it("puts the left edge to the north of a line running east", () => {
    expect(
      ribbonOutline(
        [
          [0, 0],
          [10, 0],
        ],
        4,
      )[0],
    ).toEqual({
      left: [0, -2],
      right: [0, 2],
    });
  });
});
