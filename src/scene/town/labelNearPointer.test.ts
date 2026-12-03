import { describe, expect, it } from "vitest";
import { labelNearPointer } from "./labelNearPointer";

const pointer = { x: 100, y: 100 };

describe("labelNearPointer", () => {
  it("picks the label drawn nearest the pointer", () => {
    const candidates = [
      { label: "far", onScreen: { x: 130, y: 100 } },
      { label: "near", onScreen: { x: 105, y: 95 } },
    ];
    expect(labelNearPointer(candidates, pointer, 40)).toBe("near");
  });

  it("picks nothing when every label lies beyond reach", () => {
    const candidates = [{ label: "far", onScreen: { x: 200, y: 100 } }];
    expect(labelNearPointer(candidates, pointer, 40)).toBeUndefined();
  });

  it("skips labels that are not on screen", () => {
    const candidates = [
      { label: "behind the camera", onScreen: undefined },
      { label: "near", onScreen: { x: 110, y: 100 } },
    ];
    expect(labelNearPointer(candidates, pointer, 40)).toBe("near");
  });
});
