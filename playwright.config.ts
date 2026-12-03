import { defineConfig, devices } from "@playwright/test";

/** Tests of the site at a phone's screen size, with touch input. */
const PHONE_TESTS = "phone.spec.ts";

const launchOptions = {
  // Without the GPU, headless Chromium draws the scene at about two frames a second, and input waits on each frame.
  args: process.platform === "darwin" ? ["--use-angle=metal"] : [],
};

export default defineConfig({
  testDir: "e2e",
  use: { baseURL: "http://localhost:4173" },
  projects: [
    {
      name: "chromium",
      testIgnore: PHONE_TESTS,
      use: { ...devices["Desktop Chrome"], launchOptions },
    },
    {
      name: "phone",
      testMatch: PHONE_TESTS,
      use: { ...devices["Pixel 7"], launchOptions },
    },
  ],
  webServer: {
    command: "npm run build && npm run preview",
    url: "http://localhost:4173",
    reuseExistingServer: !process.env.CI,
  },
});
