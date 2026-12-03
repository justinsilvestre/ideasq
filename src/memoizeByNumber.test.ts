import { describe, expect, it } from "vitest";
import { memoizeByNumber } from "./memoizeByNumber";

describe("memoizeByNumber", () => {
  it("returns what the function returns", () => {
    const double = memoizeByNumber((value: number) => value * 2);
    expect(double(21)).toBe(42);
  });

  it("calls the function once for each distinct argument", () => {
    const calls: number[] = [];
    const remember = memoizeByNumber((value: number) => {
      calls.push(value);
      return value;
    });
    [1, 2, 1, 2, 1].forEach(remember);
    expect(calls).toEqual([1, 2]);
  });
});
