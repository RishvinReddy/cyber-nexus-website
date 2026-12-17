import { expect, test } from "@playwright/test";

test.describe("Workflow C — Lesson completion and quizzes", () => {
  test("validates wrong/right answers, records completion without duplicates, and isolates sibling quiz state", async ({
    page,
  }) => {
    await page.goto("/learn/linux-system-basics/what-is-linux");

    const completeBtn = page.getByRole("button", {
      name: /Mark lesson complete/i,
    });
    await expect(completeBtn).toBeDisabled();

    // Wrong answer
    await page.getByRole("radio", { name: "The desktop environment" }).check();
    await page.getByRole("button", { name: "Check answer" }).click();
    await expect(
      page.getByText(/Not quite\. Review the explanation and try again\./i)
    ).toBeVisible();
    await expect(completeBtn).toBeDisabled();

    // Correct answer
    await page.getByRole("radio", { name: "The Linux kernel" }).check();
    await page.getByRole("button", { name: "Check answer" }).click();
    await expect(
      page.getByText(/Correct\. You can complete this lesson\./i)
    ).toBeVisible();
    await expect(completeBtn).toBeEnabled();

    await completeBtn.click();
    await expect(
      page.getByRole("button", { name: /Lesson completed/i })
    ).toBeDisabled();

    // Verify localStorage has exactly 1 entry
    const stored = await page.evaluate(() =>
      window.localStorage.getItem(
        "cyber-nexus:learning-progress:v1:linux-system-basics"
      )
    );
    expect(JSON.parse(stored ?? "[]")).toEqual(["what-is-linux"]);

    // Navigate to sibling lesson — quiz state must be reset
    await page.getByRole("link", { name: /Next lesson/i }).click();
    await expect(page).toHaveURL(/\/learn\/linux-system-basics\/terminal-and-shell/);
    await expect(
      page.getByRole("button", { name: "Check answer" })
    ).toBeDisabled();
    await expect(
      page.getByText(/Correct\. You can complete this lesson\./i)
    ).toHaveCount(0);

    // Return to previous lesson & refresh — completion persists
    await page.getByRole("link", { name: /Previous lesson/i }).click();
    await expect(page).toHaveURL(/\/learn\/linux-system-basics\/what-is-linux/);
    await page.reload();
    await expect(
      page.getByRole("button", { name: /Lesson completed/i })
    ).toBeVisible();
  });
});
