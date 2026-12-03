import { expect as baseExpect, test } from "@playwright/test";

/** Labels appear only once the scene has first been drawn, which takes several seconds. */
const expect = baseExpect.configure({ timeout: 20_000 });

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

  test.describe("in the opening view", () => {
    test("names the town's large parts", async ({ page }) => {
      await page.goto("/");
      await expect(
        page.getByText("Ten neighbourhoods", { exact: true }),
      ).toBeVisible();
    });

    test("leaves single buildings unnamed", async ({ page }) => {
      await page.goto("/");
      await page.getByText("Ten neighbourhoods", { exact: true }).waitFor();
      await expect(page.getByText("Hospice")).toHaveCount(0);
    });
  });
});
