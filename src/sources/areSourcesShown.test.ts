import { describe, expect, it } from "vitest";
import { areSourcesShown } from "./areSourcesShown";

describe("areSourcesShown", () => {
  it("shows sources when the address has no query", () => {
    expect(areSourcesShown("")).toBe(true);
  });

  it("hides sources when the query sets sources to off", () => {
    expect(areSourcesShown("?sources=off")).toBe(false);
  });

  it("hides sources when other options come before it", () => {
    expect(areSourcesShown("?lang=en&sources=off")).toBe(false);
  });

  it("shows sources when the query sets sources to anything else", () => {
    expect(areSourcesShown("?sources=on")).toBe(true);
  });
});
