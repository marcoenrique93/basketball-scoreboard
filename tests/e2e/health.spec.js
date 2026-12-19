import { test, expect } from "@playwright/test";

test("Hello World appears correctly", async ({ page }) => {
  await page.goto("/");

  const heading = page.getByText("Hello World");

  await expect(heading).toBeVisible();
});
