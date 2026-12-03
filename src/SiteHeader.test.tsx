import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SiteHeader } from "./SiteHeader";

describe("SiteHeader", () => {
  it("shows the site title", () => {
    render(<SiteHeader />);
    expect(
      screen.getByRole("heading", { name: "Settlement layout" }),
    ).toBeDefined();
  });
});
