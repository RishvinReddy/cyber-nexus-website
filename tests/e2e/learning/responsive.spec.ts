import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const viewports = [
  { name: "mobile-320", width: 320, height: 720 },
  { name: "mobile-375", width: 375, height: 812 },
  { name: "mobile-390", width: 390, height: 844 },
  { name: "mobile-430", width: 430, height: 932 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1280", width: 1280, height: 800 },
];

test.describe("Workflow I & J — Responsive UX, themes, and accessibility", () => {
  for (const vp of viewports) {
    test(`renders /learn and lesson without horizontal overflow at ${vp.name}`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });

      await page.goto("/learn");
      const learnOverflowInfo = await page.evaluate(() => {
        const overflow =
          document.documentElement.scrollWidth > window.innerWidth;
        if (!overflow) return { overflow: false, offenders: [] as string[] };
        const offenders = Array.from(document.querySelectorAll("*"))
          .filter((el) => el.getBoundingClientRect().right > window.innerWidth + 1)
          .slice(0, 5)
          .map((el) => `${el.tagName}.${el.className}`);
        return { overflow: true, offenders };
      });
      expect(
        learnOverflowInfo.overflow,
        `/learn overflow at ${vp.name}: ${learnOverflowInfo.offenders.join(", ")}`
      ).toBe(false);

      await page.goto("/learn/linux-system-basics/what-is-linux");
      const lessonOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(lessonOverflow, `lesson overflow at ${vp.name}`).toBe(false);
    });
  }

  test("mobile curriculum drawer opens, closes, and closes on lesson navigation", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/learn/linux-system-basics/what-is-linux");

    const openDrawerBtn = page.getByRole("button", { name: /COURSE OUTLINE/i });
    await expect(openDrawerBtn).toBeVisible();
    await openDrawerBtn.click();

    await expect(openDrawerBtn).toHaveAttribute("aria-expanded", "true");

    await page.getByRole("link", { name: /Terminal and Shell/i }).first().click();
    await expect(page).toHaveURL(/\/learn\/linux-system-basics\/terminal-and-shell/);
    await expect(
      page.getByRole("button", { name: /COURSE OUTLINE/i })
    ).toHaveAttribute("aria-expanded", "false");
  });

  test("passes axe-core WCAG 2.1 AA in dark and light themes", async ({
    page,
  }) => {
    await page.goto("/learn");
    const darkResults = await new AxeBuilder({ page }).analyze();
    expect(darkResults.violations).toEqual([]);

    const themeBtn = page.getByRole("button", { name: /Switch to light theme/i }).first();
    await themeBtn.click();
    await expect(page.locator("html")).toHaveClass(/light/);

    const lightResults = await new AxeBuilder({ page }).analyze();
    expect(lightResults.violations).toEqual([]);
  });
});
