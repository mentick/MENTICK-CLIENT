import { expect, test } from '@playwright/test';

test('앱에 접속하면 로그인 페이지로 이동한다', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/sign-in$/);
  await expect(page.getByRole('heading', { name: '로그인' })).toBeVisible();
});
