import { expect as baseExpect, type Page, test } from "@playwright/test";

/** Where the scene is drawn without a GPU, each step can take several seconds. */
const expect = baseExpect.configure({ timeout: 20_000 });

test.describe.configure({ timeout: 120_000 });

function placeHeading(page: Page) {
  return page
    .getByRole("region", { name: "Place" })
    .getByRole("heading", { level: 2 });
}

test.describe("the places to explore", () => {
  test("open from the menu", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Menu" }).click();
    await page.getByRole("link", { name: "The central square" }).click();
    await expect(placeHeading(page)).toHaveText("The central square");
  });

  test.describe("at the first place", () => {
    test.beforeEach(async ({ page }) => {
      await page.goto("/#places/central-square");
    });

    test("move on to the next place", async ({ page }) => {
      await page.getByRole("button", { name: "Next place" }).click();
      await expect(placeHeading(page)).toHaveText("The House of Spirits");
    });

    test("put the next place in the address", async ({ page }) => {
      await page.getByRole("button", { name: "Next place" }).click();
      await expect
        .poll(() => page.evaluate(() => window.location.hash))
        .toBe("#places/house-of-spirits");
    });

    test("cannot go back before the first place", async ({ page }) => {
      await expect(
        page.getByRole("button", { name: "Previous place" }),
      ).toBeDisabled();
    });

    test("count the places", async ({ page }) => {
      await expect(
        page.getByRole("navigation", { name: "Tour" }),
      ).toContainText("1 / 13");
    });
  });

  test("return to the previous place with the back button", async ({
    page,
  }) => {
    await page.goto("/#places/school");
    await page.getByRole("button", { name: "Next place" }).click();
    await expect(placeHeading(page)).toHaveText("The kindergarten");
    await page.goBack();
    await expect(placeHeading(page)).toHaveText("The school");
  });
});
