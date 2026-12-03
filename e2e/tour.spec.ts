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
      await expect(tourNav(page)).toContainText("2 / 9");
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

  test.describe("from the menu of all buildings", () => {
    test("expands the menu", async ({ page }) => {
      await openJumpMenu(page);
      await expect(jumpMenuButton(page)).toHaveAttribute(
        "aria-expanded",
        "true",
      );
    });

    test("links each stop to its hash", async ({ page }) => {
      await openJumpMenu(page);
      await expect(page.getByRole("link", { name: "Court" })).toHaveAttribute(
        "href",
        "#tour/court",
      );
    });

    test("jumps to the chosen stop", async ({ page }) => {
      await openJumpMenu(page);
      await page.getByRole("link", { name: "Parliament" }).click();
      await expect(captionHeading(page)).toHaveText("Parliament");
    });

    test.describe("closes the menu", () => {
      test("once a stop is chosen", async ({ page }) => {
        await openJumpMenu(page);
        await page.getByRole("link", { name: "Parliament" }).click();
        await expect(jumpMenuLink(page)).toBeHidden();
      });

      test("when its button is pressed again", async ({ page }) => {
        await openJumpMenu(page);
        await jumpMenuButton(page).click();
        await expect(jumpMenuLink(page)).toBeHidden();
      });

      test("on Escape", async ({ page }) => {
        await openJumpMenu(page);
        await page.keyboard.press("Escape");
        await expect(jumpMenuLink(page)).toBeHidden();
      });

      test("on a click elsewhere", async ({ page }) => {
        await openJumpMenu(page);
        await page.mouse.click(200, 400);
        await expect(jumpMenuLink(page)).toBeHidden();
      });

      test("when the tour moves on by key", async ({ page }) => {
        await openJumpMenu(page);
        await page.keyboard.press("ArrowRight");
        await expect(jumpMenuLink(page)).toBeHidden();
      });
    });
  });
});

function jumpMenuButton(page: Page) {
  return tourNav(page).getByRole("button", { name: "All buildings" });
}

function jumpMenuLink(page: Page) {
  return page.getByRole("link", { name: "Court" });
}

async function openJumpMenu(page: Page) {
  await jumpMenuButton(page).click();
}

test.describe("a link to a tour stop", () => {
  test("opens that stop", async ({ page }) => {
    await page.goto("/#tour/court");
    await expect(captionHeading(page)).toHaveText("Court");
  });
});
