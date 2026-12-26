import { expect, test, type Page } from '@playwright/test'
import { enter, goBack, kept } from './app'

const SIDEWAYS = () => document.documentElement.scrollWidth - document.documentElement.clientWidth

async function openTridentine(page: Page): Promise<void> {
  await page.locator('.tab-bar button', { hasText: 'Missário' }).click()
  await page.locator('.segment', { hasText: 'Missa tridentina' }).click()
  await expect(page.getByRole('heading', { name: 'A Missa tridentina' })).toBeVisible()
}

const reader = (page: Page) => page.getByRole('region', { name: 'Acompanhar a Missa tridentina' })
const next = (page: Page) => page.getByRole('button', { name: 'Próxima parte' })

test('acompanhar a Missa vai da entrada do padre ao Deo gratias', async ({ page }) => {
  await enter(page)
  await openTridentine(page)
  await page.getByRole('button', { name: /^Acompanhar a Santa Missa/ }).click()
  await expect(reader(page).getByRole('heading', { name: 'Entrada do sacerdote' })).toBeVisible()
  await expect(page.locator('.tab-bar')).toBeHidden()
  await next(page).click()
  await expect(reader(page).locator('[lang="la"]').first()).toBeVisible()
  for (let i = 0; i < 60 && (await next(page).isVisible()); i++) await next(page).click()
  await page.getByRole('button', { name: 'Deo gratias' }).click()
  await expect(page.getByRole('button', { name: /^Acompanhar a Santa Missa/ })).toBeVisible()
})

test('quem fecha no meio volta para a parte onde parou', async ({ page }) => {
  await enter(page)
  await openTridentine(page)
  await page.getByRole('button', { name: /^Acompanhar a Santa Missa/ }).click()
  await page.getByRole('button', { name: 'Todas as partes' }).click()
  await page.locator('dialog[open]').getByRole('button', { name: 'Sanctus', exact: true }).click()
  await expect(reader(page).getByRole('heading', { name: 'Sanctus' })).toBeVisible()
  await page.getByRole('button', { name: 'Fechar' }).click()
  await page.getByRole('button', { name: /^Continuar a acompanhar/ }).click()
  await expect(reader(page).getByRole('heading', { name: 'Sanctus' })).toBeVisible()
  expect(await kept(page, 'leitura-parada')).toContain('tridentina')
})

test('cada assunto abre na sua página e volta para a lista', async ({ page }) => {
  await enter(page)
  await openTridentine(page)
  const rows = page.locator('.tridentine-more .custom-row')
  const total = await rows.count()
  expect(total).toBeGreaterThanOrEqual(5)
  for (let i = 0; i < total; i++) {
    const title = await rows.nth(i).locator('strong').innerText()
    await rows.nth(i).click()
    await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible()
    expect(await page.evaluate(SIDEWAYS), title).toBe(0)
    await goBack(page)
    await expect(rows.first()).toBeVisible()
  }
})

test('com a letra no máximo, a parte da Missa continua cabendo e o botão continua à mão', async ({ page }) => {
  await enter(page)
  await openTridentine(page)
  await page.addStyleTag({ content: ':root { font-size: 200% !important }' })
  await page.getByRole('button', { name: /^Acompanhar a Santa Missa/ }).click()
  const wide = await reader(page).locator('.immersive-text *').evaluateAll((els) => els.filter((el) => el.getBoundingClientRect().right > innerWidth + 1).length)
  expect(wide).toBe(0)
  await expect(next(page)).toBeInViewport()
})
