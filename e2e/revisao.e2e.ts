import { expect, test } from '@playwright/test'
import { enter, goBack, openMenu } from './app'

const MORNING = Date.parse('2027-01-02T09:30:00-03:00')

test('a oração da manhã volta ao passo em que parou e pode começar de novo', async ({ page }) => {
  await enter(page, { 'leitura-parada': { guiada: { conjunto: 'manha', passo: 2, em: MORNING }, encontro: null } })
  await page.locator('.tab-bar button', { hasText: 'Orações' }).click()
  await page.locator('.feature-card', { hasText: 'Manhã e noite' }).click()
  await expect(page.getByRole('img', { name: /^Passo 3 de/ })).toBeVisible()
  await page.getByRole('button', { name: 'Começar de novo' }).click()
  await expect(page.getByRole('img', { name: /^Passo 1 de/ })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Começar de novo' })).toHaveCount(0)
})

test('quem escreve na busca que está em crise vê os telefones primeiro', async ({ page }) => {
  await enter(page)
  await page.locator('.menu-button:visible').first().click()
  await page.locator('.menu-search').click()
  await page.getByRole('searchbox').fill('não quero mais viver')
  await expect(page.getByRole('heading', { name: 'Fale com alguém agora' })).toBeVisible()
  await page.locator('.compact-item').first().click()
  await expect(page.getByRole('heading', { level: 1, name: /ajuda/i })).toBeVisible()
})

test('tirar de Hoje o caminho parado tira num toque só', async ({ page }) => {
  await enter(page, { jornada: { motivo: 'primeira-vez', parado: { id: 'primeira-vez', passo: 3, em: '2027-01-02' }, feitos: [], dispensado: false } })
  await page.getByRole('button', { name: /^Tirar ".*" de Hoje$/ }).click()
  await expect(page.locator('.home-row', { hasText: /Você parou aqui|Quando quiser/ })).toHaveCount(0)
})

test('nada do app esbarra na política de conteúdo', async ({ page }) => {
  const blocked: string[] = []
  page.on('console', (message) => {
    if (message.text().includes('Content Security Policy')) blocked.push(message.text())
  })
  await enter(page)
  await openMenu(page, 'Canto gregoriano')
  await page.locator('main button, .page button').filter({ hasText: /Ouvir|Kyrie|Salve/ }).first().click()
  await goBack(page)
  await page.locator('.tab-bar button', { hasText: 'Aprender' }).click()
  await page.getByRole('button', { name: /Gestos/ }).first().click()
  await expect(page.locator('canvas').first()).toBeVisible({ timeout: 12_000 })
  expect(blocked).toEqual([])
})

test('os caminhos de quem já vai estão em Aprender e levam uns aos outros', async ({ page }) => {
  await enter(page)
  await page.locator('.tab-bar button', { hasText: 'Aprender' }).click()
  await page.getByRole('button', { name: 'Achar o meu lugar' }).click()
  await expect(page.getByText('Quase sempre é num grupo que se fazem amigos.')).toBeVisible()
  await page.getByRole('button', { name: 'Fechar' }).first().click()
  await page.getByRole('button', { name: 'A vontade esfriou' }).click()
  await expect(page.getByText('Aconteceu com os santos também.')).toBeVisible()
})

test('o calendário passa para o dia novo depois da meia-noite', async ({ page }) => {
  await enter(page)
  await openMenu(page, 'Calendário')
  await expect(page.locator('.day-cell.is-selected')).toHaveAttribute('aria-label', /^Hoje, .* 2 de janeiro/i)
  await page.clock.setFixedTime(new Date('2027-01-03T00:05:00-03:00'))
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')))
  await expect(page.locator('.day-cell.is-selected')).toHaveAttribute('aria-label', /^Hoje, .* 3 de janeiro/i)
})
