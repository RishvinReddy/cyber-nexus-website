import { expect, test } from "@playwright/test";

test.describe("Workflow A — First-time visitor onboarding", () => {
  test("opens /learn without authentication and offers clear starting point", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    const response = await page.goto("/learn");
    expect(response?.status()).toBe(200);

    await expect(
      page.getByRole("heading", { level: 1, name: /Build technical capability/i })
    ).toBeVisible();

    // Clear local-only / no-account explanation
    await expect(
      page.getByText(/Your learning progress, bookmarks and notes are saved locally in this browser\. No account is required\./i)
    ).toBeVisible();

    // Continue / Start learning CTA points directly to first lesson without login
    const startLink = page.getByRole("link", { name: /Start your first lesson/i });
    await expect(startLink).toBeVisible();
    await expect(startLink).toHaveAttribute(
      "href",
      "/learn/linux-system-basics/what-is-linux"
    );

    // Available paths are visible and open without authentication
    await expect(
      page.getByRole("link", { name: /Linux System Basics/i }).first()
    ).toBeVisible();

    await startLink.click();
    await expect(page).toHaveURL(/\/learn\/linux-system-basics\/what-is-linux/);
    await expect(
      page.getByRole("heading", { level: 1, name: "What Is Linux?" })
    ).toBeVisible();

    expect(errors).toEqual([]);
  });
});
