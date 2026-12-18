import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Cyber Nexus Virtual Hackathon 2027", () => {
  test("appears in homepage Events section and /events listing with tentative status", async ({
    page,
  }) => {
    await page.goto("/");
    const homeEvents = page.locator("#events");
    await expect(homeEvents).toBeVisible();
    await expect(
      homeEvents.getByRole("link", {
        name: "Cyber Nexus Virtual Hackathon 2027",
      })
    ).toBeVisible();
    await expect(homeEvents.getByText("Tentative Dates")).toBeVisible();
    await expect(homeEvents.getByText("Coming Soon")).toBeVisible();

    await page.goto("/events");
    await expect(
      page.getByRole("heading", { level: 2, name: "Upcoming Events" })
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Cyber Nexus Virtual Hackathon 2027" })
    ).toBeVisible();
    await expect(page.getByText("Tentative Dates")).toBeVisible();
    await expect(page.getByText("Coming Soon")).toBeVisible();
  });

  test("renders detail page cleanly without timezone crash or premature Register CTA", async ({
    page,
  }) => {
    const res = await page.goto(
      "/events/cyber-nexus-virtual-hackathon-2027"
    );
    expect(res?.status()).toBe(200);

    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Cyber Nexus Virtual Hackathon 2027",
      })
    ).toBeVisible();
    await expect(page.getByText("Tentative Dates")).toBeVisible();
    await expect(page.getByText("Coming Soon").first()).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Proposed Format" })
    ).toBeVisible();
    await expect(
      page.getByText(/Building practical solutions together/i)
    ).toBeVisible();
    await expect(
      page.getByText(/Indicative areas under consideration/i)
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Important Event Information" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Is registration open?" })
    ).toBeVisible();
    await expect(page.getByText(/Timezone to be announced/i)).toBeVisible();
    await expect(
      page.getByText(/Online platform to be announced/i)
    ).toBeVisible();

    // No premature Register button
    await expect(
      page.getByRole("link", { name: /^Register$/i })
    ).toHaveCount(0);

    // Responsive check on mobile & desktop
    await page.setViewportSize({ width: 375, height: 812 });
    const mobileOverflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth >
        document.documentElement.clientWidth
    );
    expect(mobileOverflow).toBe(false);

    await page.setViewportSize({ width: 1280, height: 800 });
    const darkA11y = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(darkA11y.violations).toEqual([]);

    await page.getByRole("button", { name: /Switch to light theme/i }).click();
    const lightA11y = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(lightA11y.violations).toEqual([]);
  });

  test("features Cyber Nexus Virtual Hackathon 2027 on /register with disabled registration CTA and Upcoming category", async ({
    page,
  }) => {
    const res = await page.goto("/register");
    expect(res?.status()).toBe(200);

    await expect(
      page.getByRole("heading", { name: "No Registrations Open Yet" })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", {
        level: 2,
        name: "Cyber Nexus Virtual Hackathon 2027",
      })
    ).toBeVisible();
    await expect(page.getByText("Tentative Dates").first()).toBeVisible();
    await expect(page.getByText("5–7 March 2027").first()).toBeVisible();
    await expect(page.getByText("Virtual / Online")).toBeVisible();

    const openingSoonBtn = page.getByRole("button", {
      name: "Registration Opening Soon",
    });
    await expect(openingSoonBtn).toBeVisible();
    await expect(openingSoonBtn).toBeDisabled();

    const exploreLink = page.getByRole("link", {
      name: /Explore Event Details/i,
    });
    await expect(exploreLink).toHaveAttribute(
      "href",
      "/events/cyber-nexus-virtual-hackathon-2027"
    );

    const hackathonsHeading = page.getByRole("heading", {
      level: 3,
      name: "Hackathons",
    });
    await expect(hackathonsHeading).toBeVisible();
    await expect(
      hackathonsHeading.locator("..").locator("..").getByText("Status: Upcoming")
    ).toBeVisible();

    await expect(
      page.getByRole("heading", {
        name: "No Registrations Currently Available",
      })
    ).toBeVisible();

    // Responsive check on mobile
    await page.setViewportSize({ width: 375, height: 812 });
    const mobileOverflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth >
        document.documentElement.clientWidth
    );
    expect(mobileOverflow).toBe(false);

    // Accessibility check in dark and light themes
    await page.setViewportSize({ width: 1280, height: 800 });
    const darkA11y = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(darkA11y.violations).toEqual([]);

    await page.getByRole("button", { name: /Switch to light theme/i }).click();
    const lightA11y = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(lightA11y.violations).toEqual([]);
  });
});
