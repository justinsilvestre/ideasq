import { describe, expect, it } from "vitest";
import { viewMenuSections } from "./viewMenuSections";

const ROUTES = {
  tour: {
    stops: [
      { id: "overview", title: "The settlement" },
      { id: "court", title: "Court" },
    ],
  },
  places: { stops: [{ id: "school", title: "The school" }] },
};

function entries(currentViewId: string, base = "") {
  return viewMenuSections(ROUTES, currentViewId, base).flatMap(
    (section) => section.entries,
  );
}

function entryLabelled(label: string, currentViewId = "overview", base = "") {
  return entries(currentViewId, base).find((entry) => entry.label === label);
}

describe("viewMenuSections", () => {
  it("lists the tour's stops, then the places, then the other views for exploring", () => {
    expect(entries("overview").map((entry) => entry.label)).toEqual([
      "Overview of the settlement",
      "Court",
      "The school",
      "Explore the settlement freely",
      "A neighbourhood up close",
    ]);
  });

  it("names the sections for a newcomer", () => {
    expect(
      viewMenuSections(ROUTES, "overview", "").map((section) => section.title),
    ).toEqual([
      "Tour of the governance buildings",
      "Places in the settlement",
      "Explore on your own",
    ]);
  });

  it("marks the current view", () => {
    expect(
      entries("court")
        .filter((entry) => entry.isCurrent)
        .map((entry) => entry.label),
    ).toEqual(["Court"]);
  });

  it("marks the current place", () => {
    expect(
      entries("places/school")
        .filter((entry) => entry.isCurrent)
        .map((entry) => entry.label),
    ).toEqual(["The school"]);
  });

  describe("on the settlement's own page", () => {
    it("links a place to its hash", () => {
      expect(entryLabelled("The school")?.href).toBe("#places/school");
    });

    it("links a stop to its hash", () => {
      expect(entryLabelled("Court")?.href).toBe("#tour/court");
    });

    it("links the overview to a bare hash", () => {
      expect(entryLabelled("Overview of the settlement")?.href).toBe("#");
    });

    it("links free exploration to its hash", () => {
      expect(entryLabelled("Explore the settlement freely")?.href).toBe(
        "#explore",
      );
    });

    it("links the neighbourhood to its own page", () => {
      expect(entryLabelled("A neighbourhood up close")?.href).toBe(
        "./neighbourhood-slice.html",
      );
    });
  });

  describe("on another page", () => {
    it("links a stop to the settlement's page", () => {
      expect(entryLabelled("Court", "neighbourhood", "./")?.href).toBe(
        "./#tour/court",
      );
    });

    it("links the overview to the settlement's page", () => {
      expect(
        entryLabelled("Overview of the settlement", "neighbourhood", "./")
          ?.href,
      ).toBe("./");
    });
  });
});
