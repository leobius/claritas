import { expect, test } from '@playwright/test'
import { enter, goBack, openMenu } from './app'

test('a palavra é achada pelo nome do povo, explica e leva a outra', async ({ page }) => {
  await enter(page)
  await openMenu(page, 'Glossário')
  await expect(page.locator('h1:focus')).toHaveText('Glossário')
  await page.getByPlaceholder('Procurar uma palavra').fill('chapeuzinho do papa')
  await page.locator('.compact-item:visible', { hasText: 'Solidéu' }).click()
  await expect(page.locator('h1:visible')).toHaveText('Solidéu')
  await expect(page.getByRole('heading', { name: 'Para não confundir' })).toBeVisible()
  await page.locator('.see-also:visible').getByRole('button', { name: 'Camauro' }).click()
  await expect(page.locator('h1:visible')).toHaveText('Camauro')
  await goBack(page)
  await goBack(page)
  await expect(page.getByPlaceholder('Procurar uma palavra')).toHaveValue('chapeuzinho do papa')
})

test('os assuntos separam as palavras, e a ladainha abre a oração', async ({ page }) => {
  await enter(page)
  await openMenu(page, 'Glossário')
  await page.getByRole('button', { name: 'Siglas e símbolos' }).click()
  await expect(page.locator('.compact-item:visible', { hasText: 'INRI' })).toBeVisible()
  await expect(page.locator('.compact-item:visible', { hasText: 'Turíbulo' })).toHaveCount(0)
  await goBack(page)
  await page.getByRole('button', { name: 'Missa e oração' }).click()
  await page.locator('.compact-item:visible', { hasText: 'Ladainha' }).click()
  await page.getByRole('button', { name: 'Ladainha de Nossa Senhora' }).click()
  await expect(page.locator('h1:visible')).toHaveText('Ladainha de Nossa Senhora')
})

test('de A a Z, a letra leva à parte dela, e a busca vazia tem saída', async ({ page }) => {
  await enter(page)
  await openMenu(page, 'Glossário')
  await page.getByRole('button', { name: 'De A a Z' }).click()
  await page.getByRole('navigation', { name: 'Ir para a letra' }).getByRole('button', { name: 'T', exact: true }).click()
  await expect(page.locator('.compact-item:visible', { hasText: 'Turíbulo' })).toBeInViewport()
  await goBack(page)
  await page.getByPlaceholder('Procurar uma palavra').fill('fogueira')
  await page.getByRole('button', { name: 'Procurar em todo o app' }).click()
  await expect(page.locator('.search-field:visible input')).toHaveValue('fogueira')
})

test('a busca do app acha a palavra e a página sobre escrúpulos', async ({ page }) => {
  await enter(page)
  await page.locator('.menu-button:visible').first().click()
  await page.getByRole('button', { name: 'Buscar' }).click()
  const field = page.locator('.search-field:visible input')
  await field.fill('turíbulo')
  await expect(page.locator('.compact-item:visible').first()).toContainText('Turíbulo')
  await field.fill('escrúpulo')
  await page.locator('.compact-item:visible', { hasText: 'rezado ou confessado errado' }).click()
  await expect(page.getByRole('button', { name: 'Conheça Santa Teresinha' })).toBeVisible()
})

test('a imagem abre com autor, licença e origem, sem quebrar o link no meio', async ({ page }) => {
  await enter(page)
  await openMenu(page, 'Glossário')
  await page.getByPlaceholder('Procurar uma palavra').fill('pia batismal')
  await page.locator('.compact-item:visible', { hasText: 'Pia batismal' }).click()
  const picture = page.locator('.word-picture:visible')
  await expect(picture.locator('img')).toHaveJSProperty('complete', true)
  expect(await picture.locator('img').evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0)
  for (const name of ['Ver a origem', 'Ver a licença']) {
    const link = picture.getByRole('link', { name })
    await expect(link).toHaveAttribute('href', /^https:/)
    expect(await link.evaluate((element) => element.getClientRects().length)).toBe(1)
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360)
})
