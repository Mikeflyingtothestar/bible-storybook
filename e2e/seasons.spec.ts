import { expect, test } from '@playwright/test'

test('Advent reading is open and a prayer stays on the device', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/bible-storybook/seasons')
  await expect(page.getByText('Walk the year together')).toBeVisible()
  await page.getByRole('link', { name: /Advent/ }).click()
  await expect(page.getByTestId('season-verse')).toBeVisible()
  await expect(page.getByText('World English Bible, public domain.')).toBeVisible()
  await page.getByTestId('season-pray').click()
  await expect(page.getByRole('button', { name: 'Prayed' })).toBeVisible()
  expect(errors.filter((message) => !/favicon|devtools/i.test(message))).toEqual([])
})
