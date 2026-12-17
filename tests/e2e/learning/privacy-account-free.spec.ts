import { expect, test } from "@playwright/test";

test.describe("Privacy & Account-Free Architecture", () => {
  test("never sends remote progress/notes requests or requires authentication", async ({
    page,
  }) => {
    const unexpectedApiCalls: string[] = [];
    page.on("request", (req) => {
      const url = req.url();
      if (
        url.includes("/api/") ||
        url.includes("supabase") ||
        url.includes("firebase") ||
        url.includes("auth")
      ) {
        unexpectedApiCalls.push(url);
      }
    });

    await page.goto("/learn");
    await expect(page).toHaveURL(/\/learn$/);

    await page.goto("/learn/linux-system-basics/what-is-linux");
    await page.getByRole("button", { name: /^Bookmark$/i }).click();
    await page.getByRole("button", { name: /Notes/i }).click();
    await page.getByLabel(/Personal lesson notes/i).fill("Local-only note");

    await page.getByRole("radio", { name: "The Linux kernel" }).check();
    await page.getByRole("button", { name: "Check answer" }).click();
    await page.getByRole("button", { name: /Mark lesson complete/i }).click();

    expect(unexpectedApiCalls).toEqual([]);
  });
});
