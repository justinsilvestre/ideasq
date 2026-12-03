import { describe, expect, it } from "vitest";
import { pickSpread } from "./pickSpread";

describe("pickSpread", () => {
  it("picks as many items as asked for", () => {
    expect(pickSpread([1, 2, 3, 4, 5, 6, 7], 3)).toHaveLength(3);
  });

  it("spaces its picks through the list", () => {
    expect(pickSpread(["a", "b", "c", "d"], 2)).toEqual(["b", "d"]);
  });

  it("picks nothing when asked for none", () => {
    expect(pickSpread([1, 2, 3], 0)).toEqual([]);
  });
});
