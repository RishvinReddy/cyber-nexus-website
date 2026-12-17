import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const routes = [
  "/",
  "/about",
  "/domains",
  "/team",
  "/events",
  "/achievements",
  "/join",
  "/contact",
  "/privacy",
  "/accessibility",
];

test.describe("Cyber Nexus Website — Core E2E & Accessibility", () => {
  test("all MVP routes load cleanly without console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    for (const route of routes) {
      const response = await page.goto(route);
      expect(response?.status(), `Route ${route} status`).toBe(200);
      await expect(page.locator("h1")).toBeVisible();
    }

    expect(errors).toEqual([]);
  });

  test("4-stage narrative switches interactively via click and keyboard", async ({
    page,
  }) => {
    await page.goto("/");

    const learnTab = page.getByRole("tab", { name: /Learn/i });
    await learnTab.click();
    await expect(learnTab).toHaveAttribute("aria-selected", "true", { timeout: 5000 });
    await expect(page.getByRole("tabpanel")).toContainText("STAGE 02");

    await learnTab.press("ArrowRight");
    const buildTab = page.getByRole("tab", { name: /Build/i });
    await expect(buildTab).toHaveAttribute("aria-selected", "true", { timeout: 5000 });
    await expect(page.getByRole("tabpanel")).toContainText("STAGE 03");
  });

  test("theme toggle switches between dark and light modes and persists", async ({
    page,
  }) => {
    await page.goto("/");

    const html = page.locator("html");
    await expect(html).toHaveClass(/dark/);

    const toggle = page.getByRole("button", { name: /Switch to light theme/i }).first();
    await toggle.click();
    await expect(html).not.toHaveClass(/dark/);

    await page.reload();
    await expect(html).not.toHaveClass(/dark/);
  });

  test("navigation dock expands at top and compacts on scroll in dark and light themes", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");

    const dock = page.getByTestId("nav-dock");
    await expect(dock).toHaveAttribute("data-dock-state", "expanded");
    const expandedBox = await dock.boundingBox();
    expect(expandedBox?.width).toBeGreaterThanOrEqual(1200);

    // Use mouse wheel to trigger Framer Motion useScroll properly
    await page.mouse.wheel(0, 300);
    await page.waitForTimeout(500);
    await expect(dock).toHaveAttribute("data-dock-state", "compact", { timeout: 5000 });
    await page.waitForTimeout(400);
    const compactBox = await dock.boundingBox();
    expect(compactBox?.width).toBeLessThanOrEqual(1070);

    await page.mouse.wheel(0, -300);
    await page.waitForTimeout(500);
    await expect(dock).toHaveAttribute("data-dock-state", "expanded", { timeout: 5000 });

    // Verify scroll transition in light theme as well
    await page.getByRole("button", { name: /Switch to light theme/i }).first().click();
    await page.mouse.wheel(0, 300);
    await page.waitForTimeout(500);
    await expect(dock).toHaveAttribute("data-dock-state", "compact", { timeout: 5000 });
  });

  test("no horizontal overflow on mobile (375px), tablet (768px), and desktop (1280px)", async ({
    page,
  }) => {
    for (const width of [375, 768, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/");
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(overflow, `Overflow at ${width}px`).toBe(false);
    }
  });

  test("accessibility audit passes on homepage in dark and light themes", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.getByTestId("page-transition-overlay")).toHaveCount(0, {
      timeout: 3000,
    });
    await page.waitForTimeout(350);
    const darkScan = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(darkScan.violations).toEqual([]);

    await page.getByRole("button", { name: /Switch to light theme/i }).click();
    const lightScan = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    expect(lightScan.violations).toEqual([]);
  });

  test("respects prefers-reduced-motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(page.locator("h1")).toBeVisible();
  });

  test("enforces Georgia headings, Times New Roman body, JetBrains Mono UI, and #080808 dark background", async ({
    page,
  }) => {
    await page.goto("/");

    const styles = await page.evaluate(() => {
      const body = getComputedStyle(document.body);
      const h1 = getComputedStyle(document.querySelector("h1")!);
      const h2 = getComputedStyle(document.querySelector("h2")!);
      const mono = getComputedStyle(document.querySelector(".font-mono")!);
      return {
        bodyBg: body.backgroundColor,
        bodyFont: body.fontFamily,
        h1Font: h1.fontFamily,
        h2Font: h2.fontFamily,
        monoFont: mono.fontFamily,
      };
    });

    expect(styles.bodyBg).toBe("rgb(8, 8, 8)");
    expect(styles.h1Font.toLowerCase()).toContain("georgia");
    expect(styles.h2Font.toLowerCase()).toContain("georgia");
    expect(styles.bodyFont.toLowerCase()).toContain("times new roman");
    expect(styles.monoFont.toLowerCase()).toContain("jetbrains");

    await page.getByRole("button", { name: /Switch to light theme/i }).click();
    const lightBg = await page.evaluate(
      () => getComputedStyle(document.body).backgroundColor
    );
    expect(lightBg).toBe("rgb(248, 247, 250)");
  });
});
