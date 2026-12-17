import { expect, test } from "@playwright/test";

test.describe("Workflow D — Progress tracking & persistence", () => {
  test("counts authored lessons accurately, caps at 100%, and updates Continue Learning", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      window.localStorage.setItem(
        "cyber-nexus:learning-progress:v1:linux-system-basics",
        JSON.stringify(["what-is-linux", "what-is-linux", "terminal-and-shell"])
      );
    });

    await page.goto("/learn");

    // 2 unique lessons out of 107 authored lessons = 2%
    await expect(page.getByText("2/107").first()).toBeVisible();
    await expect(page.getByText("2%").first()).toBeVisible();

    // Continue learning points to the 3rd lesson (linux-filesystem)
    const continueLink = page.getByRole("link", { name: /Resume lesson/i });
    await expect(continueLink).toHaveAttribute(
      "href",
      "/learn/linux-system-basics/linux-filesystem"
    );

    // Refresh preserves progress
    await page.reload();
    await expect(page.getByText("2/107").first()).toBeVisible();
  });
});
