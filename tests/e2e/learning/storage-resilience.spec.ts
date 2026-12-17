import { expect, test } from "@playwright/test";
import { authoredLearningPaths } from "../../../src/content/learning-modules";

const totalAuthoredLessons = authoredLearningPaths.reduce(
  (sum, path) => sum + path.lessons.length,
  0
);

test.describe("Reliability — Storage resilience & edge cases", () => {
  test("survives malformed JSON in one path without losing valid progress in another", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      window.localStorage.setItem(
        "cyber-nexus:learning-progress:v1:linux-system-basics",
        "{corrupted-json"
      );
      window.localStorage.setItem(
        "cyber-nexus:learning-progress:v1:python-basics",
        JSON.stringify(["why-python-for-security"])
      );
      window.localStorage.setItem(
        "cyber-nexus:learning-bookmarks:v1:linux-system-basics",
        JSON.stringify(["what-is-linux", "what-is-linux", "nonexistent-slug"])
      );
    });

    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/learn");
    // Valid python-basics progress (1 lesson) is preserved despite linux-system-basics corruption
    await expect(page.getByText(`1/${totalAuthoredLessons}`).first()).toBeVisible();

    await page.goto("/learn/linux-system-basics/what-is-linux");
    await expect(
      page.getByRole("heading", { level: 1, name: "What Is Linux?" })
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: /^Saved$/i })
    ).toBeVisible();

    expect(errors).toEqual([]);
  });

  test("handles blocked localStorage gracefully and surfaces warning on write", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      Object.defineProperty(window, "localStorage", {
        value: {
          getItem() {
            throw new DOMException("Blocked", "SecurityError");
          },
          setItem() {
            throw new DOMException("Blocked", "SecurityError");
          },
          removeItem() {
            throw new DOMException("Blocked", "SecurityError");
          },
        },
        configurable: true,
      });
    });

    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/learn/linux-system-basics/what-is-linux");
    await page.getByRole("button", { name: /^Bookmark$/i }).click();
    await expect(
      page.getByText(/Browser storage is unavailable/i).first()
    ).toBeVisible();

    expect(errors).toEqual([]);
  });
});
