import { expect, test } from '@playwright/test'

test('marketing pages, plans, and a blog essay', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto('/bible-storybook/features')
  await expect(page.getByText('What is in the app')).toBeVisible()
  await page.goto('/bible-storybook/pricing')
  await expect(page.getByText('Plans launching soon')).toBeVisible()
  await expect(page.getByText('Daily Bread', { exact: true })).toBeVisible()
  await expect(page.getByText('Still Waters Annual', { exact: true })).toBeVisible()
  await expect(page.getByText('Fellowship', { exact: true })).toBeVisible()
  await page.goto('/bible-storybook/churches')
  await expect(page.getByTestId('churches').getByText('Founding churches are welcome.')).toBeVisible()
  await page.goto('/bible-storybook/blog')
  await page.getByRole('link', { name: /Advent for Busy People/ }).click()
  await expect(page.getByText(/Psalm 130:5, KJV/)).toBeVisible()
  await page.goto('/bible-storybook/cookies')
  await expect(page.getByText('Draft — under review')).toBeVisible()
})
