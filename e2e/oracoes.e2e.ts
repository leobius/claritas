import { expect, test, type Page } from '@playwright/test'
import { enter, PREFERENCES } from './app'

const CATEGORIES = ['Primeiras', 'Marianas', 'Do dia', 'Santos e anjos', 'Salmos']

const chooseCategory = (page: Page, name: string) => page.locator('.category-grid button', { hasText: name }).click()

const overflow = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)

for (const category of CATEGORIES) {
  test(`toda oração de "${category}" abre com a pintura e o texto na primeira tela, também com letra maior`, async ({ page }) => {
    await enter(page, { preferencias: { ...PREFERENCES, textSize: 'maior' } })
    await page.locator('.tab-bar button', { hasText: 'Orações' }).click()
    await chooseCategory(page, category)
    const tiles = page.locator('.prayer-group .painted-tile')
    const ids = await tiles.evaluateAll((all) => all.map((tile) => (tile as HTMLElement).dataset.id ?? ''))
    expect(ids.length).toBeGreaterThan(1)
    for (const id of ids) {
      await page.locator(`.prayer-group .painted-tile[data-id="${id}"]`).click()
      await expect(page.locator('h1:focus'), id).toBeVisible()
      await expect(page.locator('.painted-cover .saint-cover-art img')).toHaveJSProperty('complete', true)
      await expect(page.locator('.prayer-text .verse').first(), id).toBeInViewport()
      expect(await overflow(page), id).toBe(0)
      await page.getByRole('button', { name: 'De onde vem' }).click()
      await expect(page.locator('.painted-parts p').first(), id).not.toBeEmpty()
      await page.locator('.painted-cover').getByRole('button', { name: 'Voltar' }).click()
      await expect(tiles.first()).toBeVisible()
    }
  })
}

test('manhã e noite, Via-Sacra e terço cabem na largura com letra maior, com os passos abertos', async ({ page }) => {
  await enter(page, { preferencias: { ...PREFERENCES, textSize: 'maior' } })
  await page.locator('.tab-bar button', { hasText: 'Orações' }).click()
  for (const id of ['terco', 'guiada', 'via-sacra']) {
    await page.locator(`.pray-tiles [data-id="${id}"]`).click()
    await expect(page.locator('h1:focus'), id).toBeVisible()
    await page.locator('.painted-page details').evaluateAll((all) => all.forEach((item) => item.setAttribute('open', '')))
    expect(await overflow(page), id).toBe(0)
    await page.locator('.painted-cover').getByRole('button', { name: 'Voltar' }).click()
    await expect(page.locator('.pray-tiles')).toBeVisible()
  }
})

test('no latim, o sentido vem depois do verso, e a forma que só existe em português continua inteira e com voz', async ({ page }) => {
  await enter(page, { preferencias: { ...PREFERENCES, prayerLanguage: 'latim' } })
  await page.locator('.tab-bar button', { hasText: 'Orações' }).click()
  await page.locator('.prayer-group .painted-tile[data-id="ato-de-contricao"]').click()
  const verses = page.locator('.prayer-text .verse')
  await expect(verses).toHaveCount(4)
  await expect(verses.first().locator('p').first()).toHaveClass('latin')
  await expect(verses.first().locator('p').last()).toHaveClass('meaning')
  await expect(verses.last().locator('p')).toHaveCount(1)
  await expect(verses.last().locator('.meaning')).toHaveCount(0)
  await expect(page.getByRole('button', { name: /^Ouvir em latim/ })).toHaveCount(1)
  await page.getByRole('button', { name: /^Ouvir(: |$)/ }).click()
  await expect(verses.last()).toHaveClass(/is-spoken-pt/)
})

test('um terço de outros mistérios parado no meio aparece na capa com o nome certo', async ({ page }) => {
  await enter(page, { 'terco-parado': { conjunto: 'dolorosos', passo: 24, em: Date.parse('2027-01-02T09:00:00-03:00') } })
  await page.locator('.tab-bar button', { hasText: 'Orações' }).click()
  await page.locator('.pray-tiles [data-id="terco"]').click()
  await expect(page.locator('.painted-span')).toHaveText('Você parou nos mistérios dolorosos')
  await expect(page.getByRole('button', { name: 'Continuar de onde parou' })).toBeVisible()
})
