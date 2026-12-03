import { describe, expect, it } from "vitest";
import { NEIGHBOURHOOD_COUNT } from "../layout/townDimensions";
import { SPECIALIST_STORE_PLOTS } from "../layout/specialistStorePlots";
import { PARLIAMENT_SITE } from "../layout/parliamentPlan";
import { TOUR_STOPS } from "./tourStops";

const stopWithId = (id: string) => {
  const stop = TOUR_STOPS.find((candidate) => candidate.id === id);
  if (!stop) throw new Error(`No stop ${id}`);
  return stop;
};

describe("TOUR_STOPS", () => {
  it("opens on the overview", () => {
    expect(TOUR_STOPS[0]?.id).toBe("overview");
  });

  it("visits the governance buildings in the order of the talk", () => {
    expect(TOUR_STOPS.map((stop) => stop.id)).toEqual([
      "overview",
      "distribution-centres",
      "distribution-centre",
      "administration",
      "central-storage",
      "vehicle-workshop",
      "specialist-stores",
      "specialist-store",
      "court",
      "parliament",
      "police",
    ]);
  });

  it("gives every stop a distinct id", () => {
    const ids = TOUR_STOPS.map((stop) => stop.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("leaves the overview without a camera of its own, so it returns to the opening view", () => {
    expect(stopWithId("overview").view).toBeUndefined();
  });

  it("gives every building stop a camera view", () => {
    expect(TOUR_STOPS.slice(1).every((stop) => stop.view !== undefined)).toBe(
      true,
    );
  });

  it("features one distribution centre in each neighbourhood", () => {
    expect(stopWithId("distribution-centres").footprints).toHaveLength(
      NEIGHBOURHOOD_COUNT,
    );
  });

  it("features each specialist store with its repair workshop", () => {
    expect(stopWithId("specialist-stores").footprints).toHaveLength(
      SPECIALIST_STORE_PLOTS.length * 2,
    );
  });

  it("features the parliament where it stands on the square", () => {
    expect(stopWithId("parliament").footprints[0]?.x).toBeCloseTo(
      PARLIAMENT_SITE.x,
    );
  });

  it("aims at the court's own footprint", () => {
    const court = stopWithId("court");
    expect(court.view?.target[0]).toBeCloseTo(court.footprints[0]?.x ?? NaN);
  });

  it("shows one distribution centre up close", () => {
    const { view } = stopWithId("distribution-centre");
    const [x, , z] = view?.position ?? [];
    const [targetX, , targetZ] = view?.target ?? [];
    expect(
      Math.hypot((x ?? 0) - (targetX ?? 0), (z ?? 0) - (targetZ ?? 0)),
    ).toBeLessThan(200);
  });

  it("keeps every distribution centre featured in the close-up", () => {
    expect(stopWithId("distribution-centre").models).toEqual(
      stopWithId("distribution-centres").models,
    );
  });

  it("names the scene's models of the featured buildings", () => {
    expect(stopWithId("central-storage").models).toEqual([
      "warehouse",
      "warehouseOffice",
    ]);
  });

  it("features nothing at the overview", () => {
    expect(stopWithId("overview").models).toEqual([]);
  });

  it("gives the amount in town from the governance group's table", () => {
    expect(stopWithId("specialist-stores").amount).toBe("2 to 4");
  });

  it("gives the police department's officers among its figures", () => {
    expect(stopWithId("police").figures).toContainEqual({
      label: "Officers",
      value: "48",
    });
  });

  it("gives the administration's floor area as placed", () => {
    expect(
      stopWithId("administration").figures.find(
        (figure) => figure.label === "Floor area",
      )?.value,
    ).toMatch(/^[\d,]+ m²$/);
  });
});
