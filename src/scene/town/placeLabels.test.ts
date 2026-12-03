import { describe, expect, it } from "vitest";
import { DETAIL_LABELS, STRUCTURE_LABELS } from "./placeLabels";

const labelNamed = (name: string) =>
  DETAIL_LABELS.find((label) => label.name === name);

describe("DETAIL_LABELS", () => {
  it("ties a town-wide building's label to its model", () => {
    expect(labelNamed("Court")?.model).toBe("court");
  });

  it("ties the parliament's label to its model", () => {
    expect(labelNamed("Parliament")?.model).toBe("parliament");
  });

  it("ties each specialist store's label to the stores' model", () => {
    expect(labelNamed("Specialist store")?.model).toBe("specialistStore");
  });

  it("leaves a place that is not one model untied", () => {
    expect(labelNamed("Gathering ground")?.model).toBeUndefined();
  });
});

describe("STRUCTURE_LABELS", () => {
  it("ties none of the town's large parts to a model", () => {
    expect(STRUCTURE_LABELS.some((label) => label.model)).toBe(false);
  });
});
