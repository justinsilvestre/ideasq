import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { SiteHeader } from "./SiteHeader";

function aboutButton() {
  return screen.getByRole("button", { name: "About this site" });
}

function renderHeader() {
  render(
    <SiteHeader title="Settlement layout" description="A compact town." />,
  );
}

describe("SiteHeader", () => {
  afterEach(cleanup);

  it("shows the site title", () => {
    renderHeader();
    expect(
      screen.getByRole("heading", { name: "Settlement layout" }),
    ).toBeDefined();
  });

  it("shows the page's description", () => {
    renderHeader();
    expect(screen.getByText("A compact town.")).toBeDefined();
  });

  it("explains the touch gestures", () => {
    renderHeader();
    expect(screen.getByText(/pinch to zoom/)).toBeDefined();
  });

  it("explains the mouse controls", () => {
    renderHeader();
    expect(screen.getByText(/scroll to zoom/)).toBeDefined();
  });

  it("starts with its description open", () => {
    renderHeader();
    expect(aboutButton().getAttribute("aria-expanded")).toBe("true");
  });

  describe("when its button is pressed", () => {
    it("folds its description away", () => {
      renderHeader();
      fireEvent.click(aboutButton());
      expect(aboutButton().getAttribute("aria-expanded")).toBe("false");
    });
  });

  describe("when its button is pressed twice", () => {
    it("opens its description again", () => {
      renderHeader();
      fireEvent.click(aboutButton());
      fireEvent.click(aboutButton());
      expect(aboutButton().getAttribute("aria-expanded")).toBe("true");
    });
  });

  describe("when the viewer presses the scene", () => {
    it("folds its description away", () => {
      renderHeader();
      fireEvent.pointerDown(document.body);
      expect(aboutButton().getAttribute("aria-expanded")).toBe("false");
    });
  });
});
