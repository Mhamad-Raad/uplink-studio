import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "webkit-phone", use: { ...devices["iPhone 15"] } },
  ],
});
