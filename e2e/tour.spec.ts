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
  // Reduced motion takes the camera straight to the stop and darkens the scene at once, so that slow, software-drawn frames do not delay the check.
  test.use({ reducedMotion: "reduce" });

  test.beforeEach(async ({ page }) => {
    await page.goto("/#tour/court");
    await expect(tourNav(page)).toBeVisible();
    await expect
      .poll(() => sceneShade(page), { timeout: 60_000 })
      .toBeGreaterThan(0.5);
  });

  test("darken for buildings other than the featured one", async ({ page }) => {
    expect(await brightnessOfLabel(page, "Parliament")).toBeLessThan(0.5);
  });

  test("stay bright for the featured building", async ({ page }) => {
    expect(await brightnessOfLabel(page, "Court")).toBe(1);
  });
});

/** Returns how much the scene is darkened, from 0 for not at all to 1 for black. */
async function sceneShade(page: Page) {
  const shade = await page
    .locator("canvas")
    .evaluate((canvas) =>
      canvas.parentElement?.style.getPropertyValue("--scene-shade"),
    );
  return Number(shade || 0);
}

/** Returns the brightness that a label in the scene is drawn at, from 0 to 1, once the label is shown. */
async function brightnessOfLabel(page: Page, name: string) {
  const label = page
    .locator("span", { hasText: new RegExp(`^${name}$`) })
    .first();
  await expect(label).toBeAttached();
  const filter = await label.evaluate(
    (element) => getComputedStyle(element).filter,
  );
  const match = /brightness\(([\d.]+)\)/.exec(filter);
  return match ? Number(match[1]) : 1;
}

test.describe("a link to a tour stop", () => {
  test("opens that stop", async ({ page }) => {
    await page.goto("/#tour/court");
    await expect(captionHeading(page)).toHaveText("Court");
  });
});
