import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { SiteQrCode } from "./SiteQrCode";

function qrButton() {
  return screen.getByRole("button", { name: "Show a QR code for this site" });
}

describe("SiteQrCode", () => {
  afterEach(cleanup);

  it("offers a button to show the QR code", () => {
    render(<SiteQrCode />);
    expect(qrButton()).toBeDefined();
  });

  it("opens the panel holding the QR code", () => {
    render(<SiteQrCode />);
    const panel = screen.getByRole("dialog", { hidden: true });
    expect(qrButton().getAttribute("popovertarget")).toBe(panel.id);
  });

  it("shows a QR code for the site's address", () => {
    render(<SiteQrCode />);
    expect(
      screen.getByRole("img", {
        name: "QR code for justinsilvestre.github.io/ideasq",
        hidden: true,
      }),
    ).toBeDefined();
  });

  it("writes out the site's address", () => {
    render(<SiteQrCode />);
    expect(screen.getByText("justinsilvestre.github.io/ideasq")).toBeDefined();
  });
});
