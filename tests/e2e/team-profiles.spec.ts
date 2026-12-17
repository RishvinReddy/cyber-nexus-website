import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { getPublishedTeamMembers } from "../../src/lib/content";

test.describe("Team Directory & Individual Profile System", () => {
  test("directory /team renders all 18 published members and division links", async ({
    page,
  }) => {
    await page.goto("/team");
    await expect(
      page.getByRole("heading", { level: 1, name: /People behind Cyber Nexus/i })
    ).toBeVisible();

    const profileLinks = page.getByRole("link", { name: /View Profile/i });
    await expect(profileLinks).toHaveCount(18);
  });

  test("all 18 individual /team/[slug] routes return 200 and render member heading", async ({
    page,
  }) => {
    const members = getPublishedTeamMembers();
    expect(members.length).toBe(18);

    for (const member of members) {
      const response = await page.goto(`/team/${member.slug}`);
      expect(response?.status(), `/team/${member.slug} status`).toBe(200);
      await expect(
        page.getByRole("heading", { level: 1, name: member.name })
      ).toBeVisible();
    }
  });

  test("unknown slug returns 404", async ({ page }) => {
    const response = await page.goto("/team/nonexistent-member-xyz");
    expect(response?.status()).toBe(404);
  });

  test("renders real photo for Rishvin Reddy, initials fallback for others, and omits empty optional sections", async ({
    page,
  }) => {
    await page.goto("/team/rishvin-reddy");
    const avatarImg = page.getByRole("img", { name: /Rishvin Reddy/i });
    await expect(avatarImg).toBeVisible();

    // Rishvin's populated profile renders verified optional sections
    await expect(
      page.getByRole("heading", { name: "Responsibilities" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Projects" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Certifications" })
    ).toBeVisible();

    // Member without photo or optional sections uses initials placeholder and omits empty sections
    await page.goto("/team/abhivarnika-m");
    await expect(page.getByText("AM").first()).toBeVisible();
    await expect(
      page.getByRole("img", { name: /Abhivarnika M/i })
    ).toHaveCount(0);
    await expect(
      page.getByRole("heading", { name: "Responsibilities" })
    ).toHaveCount(0);
    await expect(
      page.getByRole("heading", { name: "Projects" })
    ).toHaveCount(0);
    await expect(
      page.getByRole("heading", { name: "Certifications" })
    ).toHaveCount(0);
  });

  test("homepage carousel View Profile link navigates cleanly without breaking Info toggle", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");

    const viewProfileLink = page
      .getByRole("link", { name: /View profile for/i })
      .nth(2);
    const href = await viewProfileLink.getAttribute("href");
    expect(href).toMatch(/^\/team\/.+/);

    const infoBtn = page
      .getByRole("button", { name: /Info — Inspect role and bio/i })
      .first();
    await infoBtn.focus();
    await expect(page).toHaveURL(/\/$/);
    const closeBtn = page
      .getByRole("button", { name: /Close role and bio/i })
      .first();
    await expect(closeBtn).toBeVisible();
    await page.keyboard.press("Enter");

    await viewProfileLink.click();
    await expect(page).toHaveURL(new RegExp(`${href}$`));
  });

  test("passes axe-core WCAG 2.1 AA and responsive overflow checks on /team and /team/rishvin-reddy", async ({
    page,
  }) => {
    for (const route of ["/team", "/team/rishvin-reddy"]) {
      for (const width of [375, 768, 1280]) {
        await page.setViewportSize({ width, height: 812 });
        await page.goto(route);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth > window.innerWidth
        );
        expect(overflow, `${route} overflow at ${width}px`).toBe(false);
      }

      await page.setViewportSize({ width: 1280, height: 800 });
      await page.goto(route);
      const firstScan = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(firstScan.violations).toEqual([]);

      await page
        .getByRole("button", { name: /Switch to (light|dark) theme/i })
        .first()
        .click();
      const secondScan = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(secondScan.violations).toEqual([]);
    }
  });
});
