import { expect as baseExpect, type Page, test } from "@playwright/test";

/** Where the scene is drawn without a GPU, it can take several seconds to appear. */
const expect = baseExpect.configure({ timeout: 20_000 });

test.describe.configure({ timeout: 120_000 });

function aboutButton(page: Page) {
  return page.getByRole("button", { name: "About this site" });
}

/** Taps the scene at a share of the screen's width and height. The middle, where the opening view looks, is the default. */
async function tapScene(page: Page, across = 0.5, down = 0.5) {
  const viewport = page.viewportSize();
  if (!viewport) throw new Error("The page has no viewport");
  await page.touchscreen.tap(viewport.width * across, viewport.height * down);
}

/** Drags one finger across the middle of the scene. */
async function dragAcrossScene(page: Page) {
  const session = await page.context().newCDPSession(page);
  const touch = (type: "touchStart" | "touchMove" | "touchEnd", x: number) =>
    session.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: type === "touchEnd" ? [] : [{ x, y: 400 }],
    });
  await touch("touchStart", 100);
  for (const x of [140, 180, 220, 260]) await touch("touchMove", x);
  await touch("touchEnd", 260);
}

test.describe("the site on a phone", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.locator("canvas").waitFor();
  });

  test("explains the touch gestures", async ({ page }) => {
    await expect(page.getByText(/pinch to zoom/)).toBeVisible();
  });

  test("leaves out the mouse controls", async ({ page }) => {
    await expect(page.getByText(/scroll to zoom/)).toBeHidden();
  });

  test("folds the description away once the viewer touches the scene", async ({
    page,
  }) => {
    await tapScene(page);
    await expect(aboutButton(page)).toHaveAttribute("aria-expanded", "false");
  });

  test("shows the description again when the viewer presses its button", async ({
    page,
  }) => {
    await tapScene(page);
    await aboutButton(page).tap();
    await expect(page.getByText(/pinch to zoom/)).toBeVisible();
  });

  test("keeps the page still while the viewer drags across the scene", async ({
    page,
  }) => {
    await dragAcrossScene(page);
    await expect
      .poll(() => page.evaluate(() => window.visualViewport?.pageTop ?? 0))
      .toBe(0);
  });

  test("offers a button that resets the view", async ({ page }) => {
    await expect(
      page.getByRole("button", { name: "Reset view" }),
    ).toBeVisible();
  });

  test("fits the tour's controls within the screen", async ({ page }) => {
    const box = await page
      .getByRole("navigation", { name: "Tour" })
      .boundingBox();
    const viewport = page.viewportSize();
    expect((box?.x ?? -1) + (box?.width ?? Infinity)).toBeLessThanOrEqual(
      viewport?.width ?? 0,
    );
  });

  test.describe("in the opening view", () => {
    test.beforeEach(async ({ page }) => {
      await page.getByText("Ten neighbourhoods", { exact: true }).waitFor();
    });

    test("names a building when the viewer taps its body", async ({ page }) => {
      await tapScene(page);
      await expect(
        page.getByText("House of Spirits", { exact: true }),
      ).toBeVisible();
    });

    test("hides the name again after a tap on the mountains", async ({
      page,
    }) => {
      await tapScene(page);
      await page.getByText("House of Spirits", { exact: true }).waitFor();
      await tapScene(page, 0.5, 0.25);
      await expect(
        page.getByText("House of Spirits", { exact: true }),
      ).toHaveCount(0);
    });
  });

  test("steps to the next place with a tap", async ({ page }) => {
    await page.goto("/#places/central-square");
    await page.getByRole("button", { name: "Next place" }).tap();
    await expect(
      page.getByRole("region", { name: "Place" }).getByRole("heading"),
    ).toHaveText("The House of Spirits");
  });
});

test.describe("the neighbourhood page on a phone", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/neighbourhood-slice.html");
    await page.getByText("Meeting hall", { exact: true }).waitFor();
  });

  test("explains the touch gestures", async ({ page }) => {
    await expect(page.getByText(/pinch to zoom/)).toBeVisible();
  });

  test("keeps the page still while the viewer drags across the scene", async ({
    page,
  }) => {
    await dragAcrossScene(page);
    await expect
      .poll(() => page.evaluate(() => window.visualViewport?.pageTop ?? 0))
      .toBe(0);
  });

  test("offers a button that resets the view", async ({ page }) => {
    await expect(
      page.getByRole("button", { name: "Reset view" }),
    ).toBeVisible();
  });

  test("fits its controls within the screen", async ({ page }) => {
    const box = await page
      .getByRole("navigation", { name: "Neighbourhood page" })
      .boundingBox();
    const viewport = page.viewportSize();
    expect((box?.x ?? -1) + (box?.width ?? Infinity)).toBeLessThanOrEqual(
      viewport?.width ?? 0,
    );
  });

  test("names a building, with its size, when the viewer taps it", async ({
    page,
  }) => {
    // The meeting hall's roof, in the opening view.
    await tapScene(page, 0.77, 0.442);
    await expect(page.getByText("22 × 15 m, 2 storeys")).toBeVisible();
  });

  test("reaches the whole settlement from its menu", async ({ page }) => {
    await page.getByRole("button", { name: "Menu" }).tap();
    await page
      .getByRole("link", { name: "Explore the settlement freely" })
      .tap();
    await expect(page).toHaveURL(/#explore$/);
  });
});
