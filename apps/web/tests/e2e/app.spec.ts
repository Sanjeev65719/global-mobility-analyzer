import AxeBuilder from '@axe-core/playwright'
import { mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect, test } from '@playwright/test'

test('component gallery is accessible in light and dark themes', async ({ page }) => {
  await page.goto('/global-mobility-analyzer/components')
  await expect(page.getByRole('heading', { name: 'Component gallery' })).toBeVisible()

  const screenshotDirectory = resolve(process.cwd(), '..', '..', 'docs', 'screenshots')
  mkdirSync(screenshotDirectory, { recursive: true })

  const lightViolations = await new AxeBuilder({ page }).analyze()
  expect(lightViolations.violations).toEqual([])
  await page.screenshot({ path: resolve(screenshotDirectory, 'components-light.png'), fullPage: true })

  await page.getByRole('button', { name: 'Switch to dark theme' }).click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark')
  const darkViolations = await new AxeBuilder({ page }).analyze()
  expect(darkViolations.violations).toEqual([])
  await page.screenshot({ path: resolve(screenshotDirectory, 'components-dark.png'), fullPage: true })
})

test('workspace shortcuts and tab controls work with the keyboard', async ({ page }) => {
  await page.goto('/global-mobility-analyzer/components')
  await expect(page.getByRole('heading', { name: 'Component gallery' })).toBeVisible()
  await page.keyboard.press('Control+k')

  const searchDialog = page.getByRole('dialog', { name: 'Search workspace' })
  await expect(searchDialog).toBeVisible()
  await searchDialog.getByRole('textbox', { name: 'Search navigation' }).fill('Components')
  await searchDialog.getByRole('button', { name: 'Components Open page' }).click()
  await expect(searchDialog).toBeHidden()

  const controlsTab = page.getByRole('tab', { name: 'Controls' })
  await controlsTab.focus()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('tab', { name: 'Status' })).toHaveAttribute('aria-selected', 'true')
})
