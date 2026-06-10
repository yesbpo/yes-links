import { test, expect } from '@playwright/test'

test.describe('CreateLinkForm E2E', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
    await page.evaluate(() => {
      window.postMessage(
        { type: 'INIT_SESSION', payload: { token: 'mock-jwt-token' } },
        '*'
      )
    })
    await expect(page.getByLabel(/url de destino/i)).toBeVisible({ timeout: 5000 })
  })

  test('renders yes-ui Input for URL field and accepts input', async ({ page }) => {
    const urlInput = page.getByLabel(/url de destino/i)
    await urlInput.fill('https://yes.engineering/test')
    await expect(urlInput).toHaveValue('https://yes.engineering/test')
  })

  test('shows yes-ui Input error when URL is invalid', async ({ page }) => {
    const urlInput = page.getByLabel(/url de destino/i)
    await urlInput.fill('not-a-valid-url')
    await page.getByRole('button', { name: /crear enlace/i }).click()
    await expect(page.getByText(/formato de url inválido/i)).toBeVisible()
  })

  test('adds a tag in the form and sees it as yes-ui Badge chip', async ({ page }) => {
    const tagInput = page.getByPlaceholder(/añadir etiqueta/i)
    await tagInput.fill('campana-verano')
    await tagInput.press('Enter')
    await expect(page.getByText('campana-verano')).toBeVisible()
  })
})
