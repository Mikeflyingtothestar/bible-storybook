import { expect, test } from '@playwright/test'

test('John 3:16 opens from a name and a verse hash in both translations', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/bible-storybook/bible/john/3#16')
  await expect(page.getByTestId('verse-16')).toContainText('For God so loved the world')
  await expect(page.getByTestId('verse-16')).toContainText('only born Son')
  await page.getByTestId('version-KJV').click()
  await expect(page.getByTestId('verse-16')).toContainText('only begotten Son')
  await page.getByTestId('text-larger').click()
  await page.goto('/bible-storybook/credits')
  await expect(page.getByText('ebible.org/find/details.php?id=eng-web')).toBeVisible()
})
