import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { siteConfig } from "../../src/content/site";

test.describe("Official Social Channels — LinkedIn & Instagram", () => {
  const routesWithOfficialSocials = [
    "/",
    "/about",
    "/contact",
    "/join",
    "/register",
  ];

  for (const route of routesWithOfficialSocials) {
    test(`${route} renders official LinkedIn and Instagram links safely`, async ({
      page,
    }) => {
      await page.goto(route);

      const footer = page.locator("footer");
      const footerLinkedIn = footer.locator(
        `a[href="${siteConfig.linkedinUrl}"]`
      );
      const footerInstagram = footer.locator(
        `a[href="${siteConfig.instagramUrl}"]`
      );

      await expect(footerLinkedIn).toHaveCount(1);
      await expect(footerInstagram).toHaveCount(1);
      await expect(footerLinkedIn).toHaveAttribute("target", "_blank");
      await expect(footerLinkedIn).toHaveAttribute(
        "rel",
        /noopener noreferrer/
      );

      const mainLinkedIn = page
        .locator("main")
        .locator(`a[href="${siteConfig.linkedinUrl}"]`);
      const mainInstagram = page
        .locator("main")
        .locator(`a[href="${siteConfig.instagramUrl}"]`);

      if (route !== "/") {
        await expect(mainLinkedIn).toHaveCount(1);
        await expect(mainInstagram).toHaveCount(1);
        await expect(mainLinkedIn).toHaveAttribute("target", "_blank");
        await expect(mainLinkedIn).toHaveAttribute(
          "rel",
          /noopener noreferrer/
        );
      }
    });
  }

  test("contact, join, and register pass axe-core WCAG 2.1 AA in dark and light themes", async ({
    page,
  }) => {
    for (const route of ["/contact", "/join", "/register"]) {
      await page.goto(route);
      const darkResults = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      expect(darkResults.violations, `${route} dark a11y`).toEqual([]);

      await page.getByRole("button", { name: /Switch to light theme/i }).click();
      const lightResults = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      expect(lightResults.violations, `${route} light a11y`).toEqual([]);

      await page.getByRole("button", { name: /Switch to dark theme/i }).click();
    }
  });
});
