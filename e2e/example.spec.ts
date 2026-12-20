import { test, expect } from '@playwright/test';

// Smoke test — proves the Playwright setup works end-to-end against the built app.
// Replace / expand with real user-journey specs as you build the app (see TASK.md, Feature 9):
// paginate the list, open and close a detail view, search, and hit a 404.
test('app loads and shows the starting heading', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /Rick and Morty App/iu })).toBeVisible();
  await expect(page.getByRole('link', { name: /About/iu })).toBeVisible();
  await expect(page.getByPlaceholder(/Search characters.../iu)).toBeVisible();
  await expect(page.getByRole('button', { name: /Search/iu })).toBeVisible();
  await expect(page.getByRole('link', { name: /Next/iu })).toBeVisible();
});

test('Go to About page', async ({ page }) => {
  await page.goto('/about');
  await expect(page.getByRole('heading', { name: /About/iu })).toBeVisible();
});

test('Go to error page', async ({ page }) => {
  await page.goto('/error');
  await expect(page.getByRole('heading', { name: /Oops!/iu })).toBeVisible();
});

test('Check pagination', async ({ page }) => {
  await page.goto('/');

  const nextButton = page.getByRole('link', { name: /Next/iu });
  const previousButton = page.getByRole('link', { name: /Previous/iu });
  await nextButton.click();
  await expect(page.getByText(/Page 2 of 42/iu)).toBeVisible();
  await expect(previousButton).toBeVisible();
  await previousButton.click();
  await expect(nextButton).toBeVisible();
  await expect(page.getByText(/Page 1 of 42/iu)).toBeVisible();
});

test('Check search', async ({ page }) => {
  await page.goto('/');
  const textBeforeSearch = await page.locator('.pagination span').textContent();
  const searchInput = page.getByPlaceholder(/Search characters.../iu);
  await searchInput.fill('Rick');
  await page.getByRole('button', { name: /Search/iu }).click();

  const textAfterSearch = await page.locator('.pagination span').textContent();
  expect(textAfterSearch).not.toBe(textBeforeSearch);
});

test('Click on character card', async ({ page }) => {
  await page.goto('/');
  const characterCard = page.locator('.character-link').first();
  await characterCard.click();
  await expect(page.locator('aside')).toBeVisible();
  await expect(page.getByRole('link', { name: /Close/iu })).toBeVisible();
  await page.getByRole('link', { name: /Close/iu }).click();
  await expect(page.locator('aside')).not.toBeVisible();
});
