import { expect as baseExpect, type Page, test } from "@playwright/test";

/** Where the scene is drawn without a GPU, it can take several seconds to appear. */
const expect = baseExpect.configure({ timeout: 20_000 });

test.describe.configure({ timeout: 120_000 });

function aboutButton(page: Page) {
  return page.getByRole("button", { name: "About this site" });
}

/** Taps the middle of the scene, away from the title and the controls. */
async function tapScene(page: Page) {
  const viewport = page.viewportSize();
  if (!viewport) throw new Error("The page has no viewport");
  await page.touchscreen.tap(viewport.width / 2, viewport.height / 2);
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
});
