import { expect, test } from '@playwright/test'
import { closeNotice, enter, goBack, kept, openMenu } from './app'

test('quem chega diz o que o trouxe, para no meio do caminho e continua dali', async ({ page }) => {
  await enter(page, { preferencias: { onboardingSeen: false } })
  await page.getByRole('button', { name: 'Entrar', exact: true }).click()
  await page.getByRole('button', { name: 'Continuar' }).click()
  await page.getByRole('button', { name: 'Quero voltar para a Igreja' }).click()
  await page.getByRole('button', { name: 'Começar' }).click()
  await page.getByRole('button', { name: 'Continuar' }).click()
  const step = await page.locator('.immersive-title').innerText()
  await page.getByRole('button', { name: 'Fechar' }).click()
  await page.reload()
  await closeNotice(page)
  await page.locator('.home-row', { hasText: 'Você parou aqui' }).click()
  await expect(page.locator('.immersive-title')).toHaveText(step)
})

test('uma página aberta pelo menu recebe o foco no título', async ({ page }) => {
  await enter(page)
  await openMenu(page, 'Preciso de ajuda')
  await expect(page.locator('h1:focus')).toHaveCount(1)
})

test('o terço vai do sinal da cruz ao fim', async ({ page }) => {
  await enter(page)
  await page.locator('.tab-bar button', { hasText: 'Orações' }).click()
  await page.getByRole('button', { name: /Rezar o terço/ }).first().click()
  await page.getByRole('button', { name: 'Rezar agora' }).click()
  await expect(page.locator('.immersive-title')).toHaveText('Sinal da cruz')
  const next = page.locator('.immersive-row .primary')
  for (let touch = 0; touch < 120 && (await next.innerText()) !== 'Amém'; touch += 1) await next.click()
  await next.click()
  await expect(page.locator('.immersive')).toHaveCount(0)
})

test('um convite colado vira um combinado', async ({ page }) => {
  await enter(page)
  await openMenu(page, 'Rezar junto')
  await page.locator('summary', { hasText: 'Recebi um convite' }).click()
  await page.locator('.together-paste input').fill('Vem rezar comigo? https://leobius.com.br/claritas/junto#t=terco&d=2027-01-02&h=21%3A00&n=Ana')
  await page.locator('.together-paste button').click()
  await page.getByRole('button', { name: 'Vou, sim' }).click()
  await goBack(page)
  await expect(page.getByRole('heading', { name: 'Combinado' })).toBeVisible()
})

test('nenhuma aba sai da tela com a letra no máximo', async ({ page }) => {
  await enter(page)
  await page.addStyleTag({ content: ':root { font-size: 200% !important }' })
  const last = await page.locator('.tab-bar button').last().boundingBox()
  expect((last?.x ?? 0) + (last?.width ?? 999)).toBeLessThanOrEqual(360)
})

test('o que a avó contou fica guardado no costume', async ({ page }) => {
  await enter(page)
  await openMenu(page, 'Costumes e tradições')
  await expect(page.getByRole('heading', { name: 'Nesta época' })).toBeVisible()
  await page.locator('.custom-row', { hasText: 'Folia de Reis' }).click()
  await page.getByLabel('O que contaram').fill('O vô tocava caixa em Minas.')
  await page.reload()
  await closeNotice(page)
  await openMenu(page, 'Costumes e tradições')
  await page.locator('.custom-row', { hasText: 'Folia de Reis' }).click()
  await expect(page.getByLabel('O que contaram')).toHaveValue('O vô tocava caixa em Minas.')
})

test('o terço continua na conta em que parou', async ({ page }) => {
  await enter(page, { 'terco-parado': { conjunto: 'dolorosos', passo: 24, em: Date.parse('2027-01-02T09:00:00-03:00') } })
  await page.locator('.home-row', { hasText: 'Continuar o terço' }).click()
  await expect(page.getByRole('dialog').or(page.locator('.immersive')).first()).toBeVisible()
  await expect(page.locator('.immersive-label').first()).toHaveText('A Flagelação de Jesus')
  await page.getByRole('button', { name: 'Próxima conta' }).click()
  await expect.poll(() => kept(page, 'terco-parado')).toContain('"passo":25')
})

test('um terço parado ontem não volta', async ({ page }) => {
  await enter(page, { 'terco-parado': { conjunto: 'dolorosos', passo: 24, em: Date.parse('2027-01-01T20:00:00-03:00') } })
  await expect(page.locator('.home-row').first()).toBeVisible()
  await expect(page.locator('.home-row', { hasText: 'Continuar o terço' })).toHaveCount(0)
})
