import { expect, test } from "@playwright/test";

test.describe("Workflow B & H — Learning path & lesson navigation", () => {
  test("navigates from overview to lessons, prev/next, browser back/forward, and handles invalid routes", async ({
    page,
  }) => {
    await page.goto("/learn/linux-system-basics");

    await expect(
      page.getByRole("heading", { level: 1, name: "Linux System Basics" })
    ).toBeVisible();
    await expect(page.getByText(/Module 01/i).first()).toBeVisible();

    // Open first lesson
    await page.getByRole("link", { name: /What Is Linux\?/i }).first().click();
    await expect(page).toHaveURL(/\/learn\/linux-system-basics\/what-is-linux/);
    await expect(
      page.getByRole("heading", { level: 1, name: "What Is Linux?" })
    ).toBeVisible();

    // First lesson has no Previous lesson link, only Next lesson
    await expect(
      page.getByRole("link", { name: /Previous lesson/i })
    ).toHaveCount(0);

    const nextLink = page.getByRole("link", { name: /Next lesson/i });
    await expect(nextLink).toBeVisible();
    await nextLink.click();

    await expect(page).toHaveURL(/\/learn\/linux-system-basics\/terminal-and-shell/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Terminal and Shell" })
    ).toBeVisible();

    // Browser back / forward
    await page.goBack();
    await expect(page).toHaveURL(/\/learn\/linux-system-basics\/what-is-linux/);
    await page.goForward();
    await expect(page).toHaveURL(/\/learn\/linux-system-basics\/terminal-and-shell/);

    // Invalid path & lesson URLs return 404 without crashing
    const badPath = await page.goto("/learn/nonexistent-path-xyz");
    expect(badPath?.status()).toBe(404);
    const badLesson = await page.goto(
      "/learn/linux-system-basics/nonexistent-lesson-xyz"
    );
    expect(badLesson?.status()).toBe(404);
  });

  test("last lesson in path shows finish link instead of next lesson", async ({
    page,
  }) => {
    await page.goto("/learn/linux-system-basics/bash-scripting-basics");
    await expect(
      page.getByRole("heading", { level: 1, name: "Bash Scripting Basics" })
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Path complete/i })
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Previous lesson/i })
    ).toBeVisible();
  });
});
