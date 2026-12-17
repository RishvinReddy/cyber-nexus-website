import { test, expect } from "@playwright/test";

test.describe("Premium Interactive Cursor System", () => {
  test("tracks pointer, switches interactive states, and never blocks clicks", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");

    const cursor = page.getByTestId("custom-cursor");
    await expect(cursor).toBeAttached();
    await expect(page.locator("html")).toHaveAttribute(
      "data-custom-cursor",
      "active"
    );

    // Move pointer to neutral area
    await page.mouse.move(40, 400);
    await expect(cursor).toHaveAttribute("data-cursor-visible", "true");
    await expect(cursor).toHaveAttribute("data-cursor-state", "default");

    // Hover over a button / magnetic CTA
    const exploreLink = page.getByRole("link", { name: /Explore Cyber Nexus/i });
    const box = await exploreLink.boundingBox();
    expect(box).not.toBeNull();
    if (box) {
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      await expect(cursor).toHaveAttribute("data-cursor-state", "button");
    }

    // Clicking works normally without cursor overlay interference
    await exploreLink.click();
    await expect(page).toHaveURL(/\/about/);

    expect(errors).toEqual([]);
  });

  test("disables custom cursor when prefers-reduced-motion is reduce", async ({
    browser,
  }) => {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 800 },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.goto("/");

    await page.mouse.move(200, 200);
    await expect(page.getByTestId("custom-cursor")).toHaveCount(0);
    await expect(page.locator("html")).not.toHaveAttribute(
      "data-custom-cursor",
      "active"
    );

    await context.close();
  });

  test("disables custom cursor on touch devices", async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
    });
    const page = await context.newPage();
    await page.goto("/");

    await expect(page.getByTestId("custom-cursor")).toHaveCount(0);
    await expect(page.locator("html")).not.toHaveAttribute(
      "data-custom-cursor",
      "active"
    );

    await context.close();
  });
});
