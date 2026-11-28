import { expect, test } from '@playwright/test'

test('church plan is the highest, and the preview does not bill', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/bible-storybook/churches')
  await expect(page.getByText('For churches')).toBeVisible()
  await expect(page.getByText(/highest plan/i)).toBeVisible()

  await page.goto('/bible-storybook/pricing')
  await expect(page.getByText('Highest plan', { exact: true })).toBeVisible()
  await expect(page.getByText('Church', { exact: true }).first()).toBeVisible()

  await page.goto('/bible-storybook/community')
  await expect(page.getByText('A shared practice')).toBeVisible()
  await page.getByTestId('church-preview').click()
  await expect(page.getByText('Harbour Light', { exact: true })).toBeVisible()
  await page.getByTestId('open-community').click()
  await page.getByTestId('open-wall').click()
  await page.getByLabel('Prayer request').fill('I want to die')
  await page.getByRole('button', { name: 'Share with the circle' }).click()
  await expect(page.getByTestId('crisis-card')).toBeVisible()
  await expect(page.getByText('Psalm 34:18')).toBeVisible()
  await expect(page.getByText(/what you will eat/)).toHaveCount(0)
})
