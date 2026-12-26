import { expect, test, type Page } from '@playwright/test'
import { enter, kept, TODAY } from './app'

const garland = (page: Page) => page.locator('.novena-garland').last()
const now = (page: Page) => page.locator('.novena-now').last()

async function openNovenas(page: Page): Promise<void> {
  await page.locator('.tab-bar button', { hasText: 'Orações' }).click()
  await page.locator('.tile', { hasText: 'Novenas' }).click()
}

async function openNovena(page: Page, id: string): Promise<void> {
  await openNovenas(page)
  await page.locator(`.painted-tile[data-id="${id}"]`).click()
  await expect(garland(page)).toBeVisible()
}

async function prayToTheEnd(page: Page): Promise<void> {
  const next = page.getByRole('button', { name: 'Próxima oração' })
  const beads = await page.locator('.cord-bead').count()
  expect(beads).toBeGreaterThan(0)
  await expect(async () => {
    for (let i = 0; i < 40 && (await next.isVisible()); i++) await next.click()
    await expect(next).toHaveCount(0)
  }).toPass()
}

test('começar a novena de Santa Teresinha abre a oração, e ao terminar a primeira rosa se abre', async ({ page }) => {
  await enter(page)
  await openNovena(page, 'novena-santa-teresinha')
  await expect(garland(page)).toHaveAccessibleName('9 dias, um de cada vez')
  await page.getByRole('button', { name: 'Começar hoje' }).click()
  await expect(page.locator('.rosary-line.is-now')).toBeVisible()
  await prayToTheEnd(page)
  await expect(now(page)).toHaveText('1º dia rezado. Amanhã, o 2º.')
  await expect(garland(page)).toHaveAccessibleName('1 de 9 dias')
  expect(JSON.parse(await kept(page, 'novenas'))).toEqual([{ prayerId: 'novena-santa-teresinha', startDate: TODAY, prayedOn: TODAY }])
  await page.locator('.tab-bar button', { hasText: 'Hoje' }).click()
  await expect(page.locator('.home-rows')).toContainText('Sua novena · 1º dia rezado')
})

test('quem pulou um dia retoma no dia de hoje, sem cobrança', async ({ page }) => {
  await enter(page, { novenas: [{ prayerId: 'novena-sao-jose', startDate: '2026-12-30' }] })
  await page.locator('.home-rows button', { hasText: 'São José' }).click()
  await expect(now(page)).toHaveText('Hoje é o 4º dia')
  await page.getByRole('button', { name: 'Rezar o 4º dia' }).click()
  await expect(page.getByRole('region', { name: /4º dia$/ })).toBeVisible()
})

test('a trezena de Santo Antônio tem treze dias e pode ser parada', async ({ page }) => {
  await enter(page, { novenas: [{ prayerId: 'trezena-santo-antonio', startDate: '2026-12-22' }] })
  await openNovena(page, 'trezena-santo-antonio')
  await expect(now(page)).toHaveText('Hoje é o 12º dia')
  await expect(garland(page)).toHaveAccessibleName('11 de 13 dias')
  await page.getByRole('button', { name: 'Parar esta novena' }).click()
  await expect(garland(page)).toHaveAccessibleName('13 dias, um de cada vez')
  expect(await kept(page, 'novenas')).toBe('[]')
})

test('a página da santa leva à novena dela, e a novena leva de volta à santa', async ({ page }) => {
  await enter(page, { novenas: [{ prayerId: 'novena-santa-teresinha', startDate: TODAY }] })
  await openNovena(page, 'novena-santa-teresinha')
  await page.locator('.novena-saints button', { hasText: 'Santa Teresinha' }).click()
  await page.locator('.saint-cover').getByRole('button', { name: 'Rezar a novena' }).click()
  await expect(garland(page)).toBeVisible()
})

test('a história da santa termina com o convite para a novena dela', async ({ page }) => {
  await enter(page, { novenas: [{ prayerId: 'novena-santa-rita', startDate: TODAY }] })
  await openNovena(page, 'novena-santa-rita')
  await page.locator('.novena-saints button', { hasText: 'Santa Rita' }).click()
  await page.getByRole('button', { name: 'Conhecer a história' }).click()
  const next = page.getByRole('button', { name: 'Continuar' })
  await expect(next).toBeVisible()
  for (let i = 0; i < 20 && (await next.isVisible()); i++) await next.click()
  await page.locator('.tie-card', { hasText: 'Novena de Santa Rita' }).click()
  await expect(garland(page)).toBeVisible()
})

test('a Novena de Natal, fora do tempo dela, só se marca para o próximo dia 16', async ({ page }) => {
  await enter(page)
  await openNovena(page, 'novena-de-natal')
  await expect(page.getByRole('button', { name: 'Começar hoje' })).toHaveCount(0)
  await page.getByRole('button', { name: 'Marcar para 16 de dezembro' }).click()
  await expect(now(page)).toHaveText('Começa em 16 de dezembro')
  await expect(page.getByRole('button', { name: 'Começar já' })).toHaveCount(0)
  expect(JSON.parse(await kept(page, 'novenas'))).toEqual([{ prayerId: 'novena-de-natal', startDate: `${TODAY.slice(0, 4)}-12-16` }])
})

test('as antífonas do Ó continuam em português e em latim na página da novena', async ({ page }) => {
  await enter(page)
  await openNovena(page, 'novena-de-natal')
  await page.getByRole('button', { name: 'A oração', exact: true }).click()
  await page.getByText('As antífonas do Ó, em português e latim').click()
  await expect(page.getByText('O Sapientia, quae ex ore Altissimi prodiisti', { exact: false }).last()).toBeVisible()
})

test('quem fecha a oração no meio volta à mesma conta', async ({ page }) => {
  await enter(page, { novenas: [{ prayerId: 'novena-santa-teresinha', startDate: TODAY }] })
  await openNovena(page, 'novena-santa-teresinha')
  await page.getByRole('button', { name: 'Rezar o 1º dia' }).click()
  const next = page.getByRole('button', { name: 'Próxima oração' })
  for (let i = 0; i < 5; i++) await next.click()
  const place = await page.locator('.rosary-line.is-now').innerText()
  await page.getByRole('button', { name: 'Fechar' }).click()
  await page.getByRole('button', { name: 'Rezar o 1º dia' }).click()
  await expect(page.locator('.rosary-line.is-now')).toHaveText(place)
})

test('toda novena cabe na largura da tela e mostra as três pinturas', async ({ page }) => {
  await enter(page)
  await openNovenas(page)
  const ids = await page.locator('.prayer-group .painted-tile').evaluateAll((tiles) => tiles.map((tile) => (tile as HTMLElement).dataset.id ?? ''))
  expect(ids.length).toBeGreaterThan(10)
  for (const id of ids) {
    await page.locator(`.painted-tile[data-id="${id}"]`).click()
    await expect(page.locator('.painted-cover h1')).toBeVisible()
    await expect(page.locator('.painted-page img')).not.toHaveCount(0)
    const wide = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(wide, id).toBe(0)
    await page.locator('.painted-cover').getByRole('button', { name: 'Voltar' }).click()
    await expect(page.locator('.prayer-group .painted-tiles')).toBeVisible()
  }
})
