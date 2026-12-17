import { test, expect } from "@playwright/test";

const allRoutes = [
  "/",
  "/about",
  "/domains",
  "/team",
  "/events",
  "/achievements",
  "/join",
  "/contact",
];

test.describe("Cyber Nexus — Unified Archain Curved Curtain Transition", () => {
  test("triggers Archain curved curtain transition across all routes and settles cleanly", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });

    for (const route of allRoutes) {
      await page.goto(route, { waitUntil: "domcontentloaded" });
      const overlay = page.getByTestId("page-transition-overlay");
      await expect(overlay).toHaveAttribute(
        "data-transition-kind",
        "archain-curtain"
      );
      await expect(overlay).toHaveCount(0, { timeout: 2500 });
      await expect(
        page.getByTestId("page-transition-manager")
      ).toHaveAttribute("data-active-transition", "none");
      await expect(page.locator("h1")).toBeVisible();
    }
  });

  test("browser back, forward, and reload trigger unified transition cleanly", async ({
    page,
  }) => {
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(page.getByTestId("page-transition-overlay")).toHaveCount(0, {
      timeout: 2500,
    });

    await page.getByRole("link", { name: "Domains" }).first().click();
    await expect(page).toHaveURL(/\/domains$/);
    await expect(page.getByTestId("page-transition-overlay")).toHaveCount(0, {
      timeout: 2500,
    });

    await page.getByRole("link", { name: "About" }).first().click();
    await expect(page).toHaveURL(/\/about$/);
    await expect(page.getByTestId("page-transition-overlay")).toHaveCount(0, {
      timeout: 2500,
    });

    await page.goBack();
    await expect(page).toHaveURL(/\/domains$/);
    await expect(page.locator("h1")).toBeVisible();

    await page.goForward();
    await expect(page).toHaveURL(/\/about$/);
    await expect(page.locator("h1")).toBeVisible();

    await page.reload();
    await expect(page.locator("h1")).toBeVisible();
  });

  test("works cleanly on mobile (375px) and in light theme", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(page.getByTestId("page-transition-overlay")).toHaveCount(0, {
      timeout: 2500,
    });

    await page.getByRole("button", { name: /Switch to light theme/i }).click();
    await page.goto("/events", { waitUntil: "domcontentloaded" });
    await expect(page.getByTestId("page-transition-overlay")).toHaveAttribute(
      "data-transition-kind",
      "archain-curtain"
    );
    await expect(page.getByTestId("page-transition-overlay")).toHaveCount(0, {
      timeout: 2500,
    });
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(overflow).toBe(false);
  });

  test("respects prefers-reduced-motion by skipping transition overlays", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const route of ["/", "/domains", "/about", "/team"]) {
      await page.goto(route);
      await expect(page.getByTestId("page-transition-overlay")).toHaveCount(0);
      await expect(
        page.getByTestId("page-transition-manager")
      ).toHaveAttribute("data-active-transition", "none");
      await expect(page.locator("h1")).toBeVisible();
    }
  });
});
