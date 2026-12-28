import { expect, test } from '@playwright/test';

const mockProducts = [
  {
    id: 1,
    title: 'Backpack',
    price: 25.5,
    description: 'A sturdy backpack',
    category: 'bags',
    image: 'https://example.com/backpack.png',
  },
  {
    id: 2,
    title: 'T-Shirt',
    price: 15,
    description: 'A cotton t-shirt',
    category: 'clothing',
    image: 'https://example.com/tshirt.png',
  },
];

test.beforeEach(async ({ page }) => {
  await page.route('https://fakestoreapi.com/products', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(mockProducts),
    });
  });
});

test('loads product list and empty cart summary', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Products' })).toBeVisible();
  await expect(page.getByText('Backpack')).toBeVisible();
  await expect(page.getByText('T-Shirt')).toBeVisible();
  await expect(page.getByText('Items: 0')).toBeVisible();
  await expect(page.getByText('Total: $0.00')).toBeVisible();
});

test('adds multiple items to cart and updates totals', async ({ page }) => {
  await page.goto('/');

  const addButtons = page.getByRole('button', { name: 'Add to cart' });
  await addButtons.first().click();
  await addButtons.first().click();

  await expect(page.getByText('Items: 2')).toBeVisible();
  await expect(page.getByText('Total: $40.50')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Cart (2)' })).toBeVisible();
});

test('changes quantity and removes item from product card', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Add to cart' }).first().click();
  await page.getByRole('button', { name: 'Increase quantity of Backpack' }).click();
  await expect(page.getByText('Items: 2')).toBeVisible();
  await expect(page.getByText('Total: $51.00')).toBeVisible();

  await page.getByRole('button', { name: 'Decrease quantity of Backpack' }).click();
  await expect(page.getByText('Items: 1')).toBeVisible();

  await page.getByRole('button', { name: 'Remove' }).click();
  await expect(page.getByText('Items: 0')).toBeVisible();
});

test('manages items and clears cart on /cart page', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Add to cart' }).first().click();
  await page.getByRole('link', { name: 'Cart (1)' }).click();

  await expect(page.getByRole('heading', { name: 'Shopping Cart' })).toBeVisible();
  await page.getByRole('button', { name: 'Increase quantity of Backpack' }).click();
  await expect(page.getByText('Items: 2')).toBeVisible();

  await page.getByRole('button', { name: 'Clear cart' }).click();
  await expect(page.getByText('Your cart is empty.')).toBeVisible();
});

test('persists cart across navigation and page reload', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Add to cart' }).first().click();
  await expect(page.getByText('Items: 1')).toBeVisible();

  await page.getByRole('link', { name: 'Cart (1)' }).click();
  await expect(page.getByRole('heading', { name: 'Shopping Cart' })).toBeVisible();
  await expect(page.getByText('Backpack')).toBeVisible();

  await page.getByRole('link', { name: 'Checkout', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Checkout' })).toBeVisible();
  await expect(page.getByText('Items in order: 1')).toBeVisible();
  await expect(page.getByText('Order total: $25.50')).toBeVisible();

  await page.reload();
  await expect(page.getByText('Items: 1')).toBeVisible();
  await expect(page.getByText('Order total: $25.50')).toBeVisible();
});

test('toggles light and dark theme across navigation', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

  await page.getByRole('link', { name: 'Cart (0)' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

  await page.getByRole('button', { name: 'Switch to light theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('shows error alert when products API fails', async ({ page }) => {
  await page.route('https://fakestoreapi.com/products', async (route) => {
    await route.fulfill({ status: 500, body: '' });
  });

  await page.goto('/');
  await expect(page.getByRole('alert')).toContainText('Failed to fetch products', {
    timeout: 15000,
  });
});
