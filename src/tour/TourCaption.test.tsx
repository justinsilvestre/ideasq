import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { TourCaption } from "./TourCaption";
import type { TourStop } from "./tourStops";

const STOP = {
  id: "hospital",
  title: "The hospital",
  comment: "About 51 beds.",
  figures: [],
  models: [],
  footprints: [],
} satisfies TourStop;

const SOURCED_STOP = {
  ...STOP,
  sources: [{ sourceId: 8, supports: "Hospital beds per person in the EU" }],
} satisfies TourStop;

function sourceLink() {
  return screen.getByRole("link", { name: /Healthcare resource statistics/ });
}

describe("TourCaption", () => {
  afterEach(cleanup);

  describe("when the stop cites no sources", () => {
    it("offers no list of sources", () => {
      render(<TourCaption stop={STOP} label="Place" />);
      expect(screen.queryByText("Sources")).toBeNull();
    });
  });

  describe("when the stop cites sources", () => {
    it("offers a list of sources", () => {
      render(<TourCaption stop={SOURCED_STOP} label="Place" />);
      expect(screen.getByText("Sources")).toBeDefined();
    });

    it("says what each source supports", () => {
      render(<TourCaption stop={SOURCED_STOP} label="Place" />);
      expect(
        screen.getByText("Hospital beds per person in the EU"),
      ).toBeDefined();
    });

    it("links each source to its web address", () => {
      render(<TourCaption stop={SOURCED_STOP} label="Place" />);
      expect(sourceLink().getAttribute("href")).toMatch(
        /Healthcare_resource_statistics_-_beds$/,
      );
    });

    it("opens each source in a new tab", () => {
      render(<TourCaption stop={SOURCED_STOP} label="Place" />);
      expect(sourceLink().getAttribute("target")).toBe("_blank");
    });
  });
});
