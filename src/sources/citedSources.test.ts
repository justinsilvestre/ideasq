import { describe, expect, it } from "vitest";
import { PLACE_STOPS } from "../explore/placeStops";
import { TOUR_STOPS } from "../tour/tourStops";
import { RESEARCH_SOURCES } from "./researchSources";

const CITED_IDS = [...TOUR_STOPS, ...PLACE_STOPS].flatMap((stop) =>
  (stop.sources ?? []).map(({ sourceId }) => sourceId),
);

describe("the sources cited by the tour and the places", () => {
  it("are all listed in the research findings", () => {
    expect(CITED_IDS.filter((id) => !RESEARCH_SOURCES.has(id))).toEqual([]);
  });

  it("all have a web address to link to", () => {
    expect(CITED_IDS.filter((id) => !RESEARCH_SOURCES.get(id)?.url)).toEqual(
      [],
    );
  });

  it("include at least one source", () => {
    expect(CITED_IDS.length).toBeGreaterThan(0);
  });
});
