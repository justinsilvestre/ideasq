import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { SiteHeader } from "./SiteHeader";

function aboutButton() {
  return screen.getByRole("button", { name: "About this site" });
}

describe("SiteHeader", () => {
  afterEach(cleanup);

  it("shows the site title", () => {
    render(<SiteHeader />);
    expect(
      screen.getByRole("heading", { name: "Settlement layout" }),
    ).toBeDefined();
  });

  it("explains the touch gestures", () => {
    render(<SiteHeader />);
    expect(screen.getByText(/pinch to zoom/)).toBeDefined();
  });

  it("explains the mouse controls", () => {
    render(<SiteHeader />);
    expect(screen.getByText(/scroll to zoom/)).toBeDefined();
  });

  it("starts with its description open", () => {
    render(<SiteHeader />);
    expect(aboutButton().getAttribute("aria-expanded")).toBe("true");
  });

  describe("when its button is pressed", () => {
    it("folds its description away", () => {
      render(<SiteHeader />);
      fireEvent.click(aboutButton());
      expect(aboutButton().getAttribute("aria-expanded")).toBe("false");
    });
  });

  describe("when its button is pressed twice", () => {
    it("opens its description again", () => {
      render(<SiteHeader />);
      fireEvent.click(aboutButton());
      fireEvent.click(aboutButton());
      expect(aboutButton().getAttribute("aria-expanded")).toBe("true");
    });
  });

  describe("when the viewer presses the scene", () => {
    it("folds its description away", () => {
      render(<SiteHeader />);
      fireEvent.pointerDown(document.body);
      expect(aboutButton().getAttribute("aria-expanded")).toBe("false");
    });
  });
});
