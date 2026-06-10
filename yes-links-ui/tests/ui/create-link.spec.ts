import { test, expect, Page } from '@playwright/test'

const initSession = async (page: Page) => {
  await page.goto('/')
  await page.evaluate(() => {
    window.postMessage(
      { type: 'INIT_SESSION', payload: { token: 'mock-jwt-token' } },
      '*'
    )
  })
  // Wait for the inline form to appear after handshake
  await expect(page.getByLabel(/url de destino/i)).toBeVisible({ timeout: 5000 })
}

test.describe('CreateLinkForm E2E', () => {
  test('renders yes-ui Input for URL field and accepts input', async ({ page }) => {
    await initSession(page)

    const urlInput = page.getByLabel(/url de destino/i)
    await urlInput.fill('https://yes.engineering/test')
    await expect(urlInput).toHaveValue('https://yes.engineering/test')
  })

  test('shows yes-ui Input error when URL is invalid', async ({ page }) => {
    await initSession(page)

    const urlInput = page.getByLabel(/url de destino/i)
    await urlInput.fill('not-a-valid-url')
    await page.getByRole('button', { name: /crear enlace/i }).click()

    await expect(page.getByText(/formato de url inválido/i)).toBeVisible()
  })

  test('adds a tag in the form and sees it as yes-ui Badge chip', async ({ page }) => {
    await initSession(page)

    const tagInput = page.getByLabel(/etiquetas/i)
    await tagInput.fill('campana-verano')
    await tagInput.press('Enter')

    await expect(page.getByText('campana-verano')).toBeVisible()
  })
})
