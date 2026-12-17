import { expect, test } from "@playwright/test";

test.describe("Workflow F — Personal lesson notes", () => {
  test("writes, edits, and retains notes locally across navigation and refresh", async ({
    page,
  }) => {
    await page.goto("/learn/linux-system-basics/what-is-linux");

    await page.getByRole("button", { name: /Notes/i }).click();
    const notesBox = page.getByLabel(/Personal lesson notes/i);
    await notesBox.fill("Kernel manages CPU, memory, and devices.");

    // Navigate to another lesson and return
    await page.getByRole("link", { name: /Next lesson/i }).click();
    await expect(page).toHaveURL(/\/learn\/linux-system-basics\/terminal-and-shell/);

    await page.getByRole("link", { name: /Previous lesson/i }).click();
    await page.getByRole("button", { name: /Notes/i }).click();
    await expect(page.getByLabel(/Personal lesson notes/i)).toHaveValue(
      "Kernel manages CPU, memory, and devices."
    );

    // Edit note and refresh
    await page
      .getByLabel(/Personal lesson notes/i)
      .fill("Kernel manages CPU, memory, devices, and syscalls.");
    await page.reload();
    await page.getByRole("button", { name: /Notes/i }).click();
    await expect(page.getByLabel(/Personal lesson notes/i)).toHaveValue(
      "Kernel manages CPU, memory, devices, and syscalls."
    );
  });
});
