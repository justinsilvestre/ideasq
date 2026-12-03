import { expect, test } from "@playwright/test";

test.describe("the layout site", () => {
  test("shows the title", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: "Settlement layout" }),
    ).toBeVisible();
  });

  test("renders the 3D scene", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("canvas")).toBeVisible();
  });

  test("logs no errors while loading", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto("/");
    await page.locator("canvas").waitFor();
    expect(errors).toEqual([]);
  });
});
