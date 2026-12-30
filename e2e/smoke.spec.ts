import { test, expect } from "@playwright/test";

test("앱에 접속하면 MENTICK이 보인다", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("MENTICK")).toBeVisible();
});
