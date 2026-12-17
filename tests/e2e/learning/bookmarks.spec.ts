import { expect, test } from "@playwright/test";

test.describe("Workflow E — Bookmarks", () => {
  test("saves, displays on /learn, removes, and persists across refresh", async ({
    page,
  }) => {
    await page.goto("/learn/linux-system-basics/what-is-linux");

    const bookmarkBtn = page.getByRole("button", { name: /^Bookmark$/i });
    await bookmarkBtn.click();
    await expect(
      page.getByRole("button", { name: /^Saved$/i })
    ).toBeVisible();

    // Navigate to /learn and verify bookmark appears
    await page.goto("/learn");
    const bookmarkedLink = page
      .getByRole("link", { name: /What Is Linux\?/i })
      .first();
    await expect(bookmarkedLink).toBeVisible();

    // Open bookmarked lesson and remove bookmark
    await bookmarkedLink.click();
    await expect(page).toHaveURL(/\/learn\/linux-system-basics\/what-is-linux/);
    await page.getByRole("button", { name: /^Saved$/i }).click();
    await expect(
      page.getByRole("button", { name: /^Bookmark$/i })
    ).toBeVisible();

    // Refresh and verify removal persists
    await page.reload();
    await expect(
      page.getByRole("button", { name: /^Bookmark$/i })
    ).toBeVisible();
  });
});
