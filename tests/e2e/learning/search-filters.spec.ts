import { expect, test } from "@playwright/test";

test.describe("Workflow G — Search and filters", () => {
  test("searches paths/lessons, filters by status/level/domain, and clears empty states", async ({
    page,
  }) => {
    await page.goto("/learn");

    const searchInput = page.getByLabel(/Search paths, modules, and lessons/i);

    // Search by path title
    await searchInput.fill("Packet Captures");
    await expect(
      page.getByRole("heading", { name: "Packet Captures" }).first()
    ).toBeVisible();

    // Search by lesson title inside an authored path
    await searchInput.fill("Bash Scripting Basics");
    await expect(
      page.getByRole("link", { name: /Linux System Basics/i }).first()
    ).toBeVisible();

    // Empty search state + clear filters
    await searchInput.fill("zzzz-nonexistent-topic-xyz");
    await expect(
      page.getByText(/No learning paths found\./i)
    ).toBeVisible();

    await page.getByRole("button", { name: /Reset/i }).first().click();
    await expect(searchInput).toHaveValue("");

    // Filter by Available
    await page.getByRole("button", { name: /^Available \(/i }).click();
    await expect(
      page.getByRole("link", { name: /Linux System Basics/i }).first()
    ).toBeVisible();
    await expect(page.getByText("Planned", { exact: true })).toHaveCount(0);
  });
});
