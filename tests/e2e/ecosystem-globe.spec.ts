import { expect, test } from "@playwright/test";

const VIEWPORTS = [320, 375, 390, 430, 768, 1024, 1280, 1440];

test.describe("Digital Ecosystem Globe — Click-to-Cycle & Responsive", () => {
  test("clicking or pressing Enter on the globe cycles all -> cybersecurity -> iot -> blockchain -> all", async ({
    page,
  }) => {
    await page.goto("/");

    const globe = page.getByTestId("cyber-globe");
    await expect(globe).toBeVisible();
    await expect(globe).toHaveAttribute("data-active-layer", "all");
    await expect(
      page.getByText(/Woxsen University · Digital Ecosystem/i)
    ).toBeVisible();

    // Click 1: all -> cybersecurity
    await globe.click();
    await expect(globe).toHaveAttribute("data-active-layer", "cybersecurity");
    await expect(
      page.getByText(/Cybersecurity \/ Digital Defence/i)
    ).toBeVisible();

    // Click 2: cybersecurity -> iot
    await globe.click();
    await expect(globe).toHaveAttribute("data-active-layer", "iot");
    await expect(
      page.getByText(/IoT \/ Connected Infrastructure/i)
    ).toBeVisible();

    // Click 3: iot -> blockchain
    await globe.click();
    await expect(globe).toHaveAttribute("data-active-layer", "blockchain");
    await expect(
      page.getByText(/Blockchain \/ Distributed Ledger/i)
    ).toBeVisible();

    // Keyboard Enter 4: blockchain -> all
    await globe.focus();
    await page.keyboard.press("Enter");
    await expect(globe).toHaveAttribute("data-active-layer", "all");
    await expect(
      page.getByText(/Woxsen University · Digital Ecosystem/i)
    ).toBeVisible();
  });

  test("renders reduced-motion static fallback cleanly", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const globe = page.getByTestId("cyber-globe");
    await expect(globe).toBeVisible();
    await expect(globe.locator("svg")).toBeVisible();
  });

  for (const width of VIEWPORTS) {
    test(`no horizontal overflow on homepage at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 812 });
      await page.goto("/");
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(overflow, `overflow at ${width}px`).toBe(false);
    });
  }
});
