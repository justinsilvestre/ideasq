import { expect as baseExpect, type Page, test } from "@playwright/test";

/** Where the scene is drawn without a GPU, each step of the tour can take several seconds. */
const expect = baseExpect.configure({ timeout: 20_000 });

test.describe.configure({ timeout: 120_000 });

const STOPS = [
  { id: "overview", title: "The settlement" },
  { id: "distribution-centres", title: "Distribution centres" },
  { id: "administration", title: "Administration" },
  { id: "central-storage", title: "Central storage" },
  { id: "vehicle-workshop", title: "Vehicle workshop" },
  { id: "specialist-stores", title: "Specialist stores" },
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

test.describe("the featured building's label", () => {
  test.use({ reducedMotion: "reduce" });

  for (const id of [
    "police",
    "administration",
    "vehicle-workshop",
    "court",
    "parliament",
  ])
    test(`sits in front of every other label at the stop "${id}"`, async ({
      page,
    }) => {
      await page.goto(`/#tour/${id}`);
      await expect.poll(() => sceneShade(page), { timeout: 60_000 }).toBe(0.6);
      await expect.poll(() => countFeaturedLabels(page)).toBeGreaterThan(0);
      const { featured, others } = await labelLayers(page);
      expect(Math.min(...featured)).toBeGreaterThan(Math.max(...others));
    });

  test("returns to the usual order once the darkening ends", async ({
    page,
  }) => {
    await page.goto("/#tour/court");
    await expect.poll(() => sceneShade(page), { timeout: 60_000 }).toBe(0.6);
    await page.evaluate(() => (window.location.hash = ""));
    await expect.poll(() => sceneShade(page), { timeout: 60_000 }).toBe(0);
    await expect.poll(() => countLiftedLabels(page)).toBe(0);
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

test.describe("a stop with buildings across the town", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/#tour/distribution-centres");
    await expect(tourNav(page)).toBeVisible();
    await page.getByRole("button", { name: "Zoom in on one" }).click();
  });

  test("offers to go back to all of them once zoomed in", async ({ page }) => {
    await expect(
      page.getByRole("button", { name: "Back to all" }),
    ).toBeVisible();
  });

  test("still moves on to the next stop with the right arrow key", async ({
    page,
  }) => {
    await page.keyboard.press("ArrowRight");
    await expect(captionHeading(page)).toHaveText("Administration");
  });
});

test.describe("a link to a tour stop", () => {
  test("opens that stop", async ({ page }) => {
    await page.goto("/#tour/court");
    await expect(captionHeading(page)).toHaveText("Court");
  });
});

/** Returns the stacking order of each featured label, which is drawn at full brightness, and of every other label. */
function labelLayers(page: Page) {
  return page.locator("canvas").evaluate((canvas) => {
    const labels = [...(canvas.parentElement?.children ?? [])].flatMap(
      (element) => {
        const name = element.querySelector("span");
        if (!name) return [];
        const isFeatured = !/brightness/.test(getComputedStyle(name).filter);
        return [
          { isFeatured, layer: Number(getComputedStyle(element).zIndex) },
        ];
      },
    );
    const layersOf = (isFeatured: boolean) =>
      labels
        .filter((label) => label.isFeatured === isFeatured)
        .map((label) => label.layer);
    return { featured: layersOf(true), others: layersOf(false) };
  });
}

async function countFeaturedLabels(page: Page) {
  return (await labelLayers(page)).featured.length;
}

/** Counts the labels whose stacking order differs from the one their depth in the scene gives them. */
function countLiftedLabels(page: Page) {
  return page
    .locator("canvas")
    .evaluate(
      (canvas) =>
        [...(canvas.parentElement?.children ?? [])].filter(
          (element) =>
            element instanceof HTMLElement &&
            element.style.zIndex !== "" &&
            getComputedStyle(element).zIndex !== element.style.zIndex,
        ).length,
    );
}
