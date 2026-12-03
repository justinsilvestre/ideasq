import { expect as baseExpect, type Page, test } from "@playwright/test";

/** Where the scene is drawn without a GPU, each change of view can take several seconds. */
const expect = baseExpect.configure({ timeout: 20_000 });

test.describe.configure({ timeout: 120_000 });

function menuButton(page: Page) {
  return page.getByRole("button", { name: "Menu" });
}

function menu(page: Page) {
  return page.getByRole("navigation", { name: "Views" });
}

function captionHeading(page: Page) {
  return page
    .getByRole("region", { name: "Tour stop" })
    .getByRole("heading", { level: 2 });
}

async function openMenu(page: Page, path = "/") {
  await page.goto(path);
  await menuButton(page).click();
}

test.describe("the view menu", () => {
  test("expands from its button", async ({ page }) => {
    await openMenu(page);
    await expect(menuButton(page)).toHaveAttribute("aria-expanded", "true");
  });

  test("marks the current view", async ({ page }) => {
    await openMenu(page, "/#tour/court");
    await expect(
      menu(page).getByRole("link", { name: "Court" }),
    ).toHaveAttribute("aria-current", "page");
  });

  test("links each stop to its address", async ({ page }) => {
    await openMenu(page);
    await expect(
      menu(page).getByRole("link", { name: "Court" }),
    ).toHaveAttribute("href", "#tour/court");
  });

  test("jumps to the chosen stop", async ({ page }) => {
    await openMenu(page);
    await menu(page).getByRole("link", { name: "Parliament" }).click();
    await expect(captionHeading(page)).toHaveText("Parliament");
  });

  test.describe("when free exploration is chosen", () => {
    test("puts it in the address", async ({ page }) => {
      await openMenu(page);
      await menu(page)
        .getByRole("link", { name: "Explore the settlement freely" })
        .click();
      await expect(page).toHaveURL(/#explore$/);
    });

    test("hides the tour's caption", async ({ page }) => {
      await openMenu(page);
      await menu(page)
        .getByRole("link", { name: "Explore the settlement freely" })
        .click();
      await expect(
        page.getByRole("region", { name: "Tour stop" }),
      ).toBeHidden();
    });
  });

  test("opens the neighbourhood page", async ({ page }) => {
    await openMenu(page);
    await menu(page)
      .getByRole("link", { name: "A neighbourhood up close" })
      .click();
    await expect(
      page.getByRole("heading", { name: "A slice of one neighbourhood" }),
    ).toBeVisible();
  });

  test.describe("closes", () => {
    test("once a view is chosen", async ({ page }) => {
      await openMenu(page);
      await menu(page).getByRole("link", { name: "Parliament" }).click();
      await expect(menu(page)).toBeHidden();
    });

    test("when its button is pressed again", async ({ page }) => {
      await openMenu(page);
      await menuButton(page).click();
      await expect(menu(page)).toBeHidden();
    });

    test("on Escape", async ({ page }) => {
      await openMenu(page);
      await page.keyboard.press("Escape");
      await expect(menu(page)).toBeHidden();
    });

    test("on a click elsewhere", async ({ page }) => {
      await openMenu(page);
      await page.mouse.click(200, 400);
      await expect(menu(page)).toBeHidden();
    });

    test("when the tour moves on by key", async ({ page }) => {
      await openMenu(page);
      await page.keyboard.press("ArrowRight");
      await expect(menu(page)).toBeHidden();
    });
  });
});

test.describe("the neighbourhood page", () => {
  test("links back to the whole settlement", async ({ page }) => {
    await page.goto("/neighbourhood-slice.html");
    await page.getByRole("link", { name: "← The whole settlement" }).click();
    await expect(captionHeading(page)).toHaveText("The settlement");
  });

  test("reaches a tour stop from its menu", async ({ page }) => {
    await openMenu(page, "/neighbourhood-slice.html");
    await menu(page).getByRole("link", { name: "Court" }).click();
    await expect(captionHeading(page)).toHaveText("Court");
  });
});
