import { expect as baseExpect, type Page, test } from "@playwright/test";

/** Where the scene is drawn without a GPU, each step of the tour can take several seconds. */
const expect = baseExpect.configure({ timeout: 20_000 });

test.describe.configure({ timeout: 120_000 });

const STOPS = [
  { id: "overview", title: "The settlement" },
  { id: "distribution-centres", title: "Distribution centres" },
  { id: "distribution-centre", title: "A distribution centre" },
  { id: "administration", title: "Administration" },
  { id: "central-storage", title: "Central storage" },
  { id: "vehicle-workshop", title: "Vehicle workshop" },
  { id: "specialist-stores", title: "Specialist stores" },
  { id: "specialist-store", title: "A specialist store" },
  { id: "court", title: "Court" },
  { id: "parliament", title: "Parliament" },
  { id: "police", title: "Police department" },
];

function hashOf(id: string) {
  return id === "overview" ? "" : `#tour/${id}`;
}

function expectHash(page: Page, id: string) {
  return expect
    .poll(() => page.evaluate(() => window.location.hash))
    .toBe(hashOf(id));
}

function captionHeading(page: Page) {
  return page
    .getByRole("region", { name: "Tour stop" })
    .getByRole("heading", { level: 2 });
}

function tourNav(page: Page) {
  return page.getByRole("navigation", { name: "Tour" });
}

test.describe("the governance tour", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    // Key presses are lost until the tour has mounted and begun listening.
    await expect(tourNav(page)).toBeVisible();
  });

  test("opens on the overview", async ({ page }) => {
    await expect(captionHeading(page)).toHaveText("The settlement");
  });

  test("visits every stop in order with the right arrow key", async ({
    page,
  }) => {
    for (const stop of STOPS.slice(1)) {
      await page.keyboard.press("ArrowRight");
      await expectHash(page, stop.id);
      await expect(captionHeading(page)).toHaveText(stop.title);
    }
  });

  test.describe("with the page keys", () => {
    test("moves forward with Page Down", async ({ page }) => {
      await page.keyboard.press("PageDown");
      await expectHash(page, "distribution-centres");
    });

    test("moves back with Page Up", async ({ page }) => {
      await page.keyboard.press("PageDown");
      await page.keyboard.press("PageDown");
      await page.keyboard.press("PageUp");
      await expectHash(page, "distribution-centres");
    });
  });

  test.describe("with the stop buttons", () => {
    test("moves forward with Next stop", async ({ page }) => {
      await tourNav(page).getByRole("button", { name: "Next stop" }).click();
      await expect(captionHeading(page)).toHaveText("Distribution centres");
    });

    test("moves back with Previous stop", async ({ page }) => {
      const nav = tourNav(page);
      await nav.getByRole("button", { name: "Next stop" }).click();
      await nav.getByRole("button", { name: "Previous stop" }).click();
      await expect(captionHeading(page)).toHaveText("The settlement");
    });

    test("counts the steps", async ({ page }) => {
      await tourNav(page).getByRole("button", { name: "Next stop" }).click();
      await expect(tourNav(page)).toContainText(`2 / ${STOPS.length}`);
    });
  });

  test("returns to the previous stop with the back button", async ({
    page,
  }) => {
    await page.keyboard.press("ArrowRight");
    await page.keyboard.press("ArrowRight");
    await page.goBack();
    await expect(captionHeading(page)).toHaveText("Distribution centres");
  });
});

test.describe("the labels at a tour stop", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/#tour/court");
  });

  test("darken for buildings other than the featured one", async ({ page }) => {
    await expect
      .poll(() => brightnessOfLabel(page, "Parliament"))
      .toBeLessThan(0.5);
  });

  test("stay bright for the featured building", async ({ page }) => {
    await expect
      .poll(() => brightnessOfLabel(page, "Police"))
      .toBeLessThan(0.5);
    expect(await brightnessOfLabel(page, "Court")).toBe(1);
  });
});

/** Returns the brightness that a label in the scene is drawn at, from 0 to 1. */
async function brightnessOfLabel(page: Page, name: string) {
  const filter = await page
    .locator("span", { hasText: new RegExp(`^${name}$`) })
    .first()
    .evaluate((label) => getComputedStyle(label).filter);
  const match = /brightness\(([\d.]+)\)/.exec(filter);
  return match ? Number(match[1]) : 1;
}

test.describe("a link to a tour stop", () => {
  test("opens that stop", async ({ page }) => {
    await page.goto("/#tour/court");
    await expect(captionHeading(page)).toHaveText("Court");
  });
});
