import { expect, test } from '@playwright/test'
import { enter, openMenu } from './app'

test('os cantos abrem no tempo de hoje, e os do Frisina levam ao YouTube', async ({ page }) => {
  await enter(page)
  await openMenu(page, 'Cantos litúrgicos')
  const open = page.locator('.chants-group[open]')
  await expect(open).toHaveCount(1)
  await expect(open.locator('.chant-today')).toHaveCount(1)
  await page.locator('.chants-group summary', { hasText: 'Quaresma' }).click()
  await page.locator('.chant-item', { hasText: 'Miserere mei, Deus' }).getByRole('button', { name: /^Miserere/ }).click()
  await expect(page.getByText('Cria em mim, ó Deus, um coração puro', { exact: false })).toBeVisible()
  await page.getByRole('button', { name: 'Voltar' }).last().click()
  const links = page.locator('.chants-outside a')
  await expect(links).toHaveCount(3)
  for (const link of await links.all()) await expect(link).toHaveAttribute('href', /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/)
})
