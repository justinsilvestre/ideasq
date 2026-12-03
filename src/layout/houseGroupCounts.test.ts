import { describe, expect, it } from "vitest";
import { houseGroupCounts } from "./houseGroupCounts";

describe("houseGroupCounts", () => {
  it("gives the first neighbourhoods one more when the total doesn't divide evenly", () => {
    expect(houseGroupCounts(104, 10)).toEqual([
      11, 11, 11, 11, 10, 10, 10, 10, 10, 10,
    ]);
  });
});
