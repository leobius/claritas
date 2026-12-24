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
  await page.getByRole('button', { name: /^Rezar o terço/ }).click()
  await expect(page.locator('.rosary-line').first()).toHaveText('Em nome do Pai,')
  const next = page.getByRole('button', { name: 'Próxima oração' })
  for (let prayer = 0; prayer < 79; prayer += 1) await next.click()
  await page.getByRole('button', { name: 'Amém', exact: true }).click({ timeout: 12_000 })
  await expect(page.locator('.rosary-prayer')).toHaveCount(0)
})

test('a Via-Sacra abre em Orações, corre sozinha e continua na estação em que parou', async ({ page }) => {
  await enter(page)
  await page.locator('.tab-bar button', { hasText: 'Orações' }).click()
  await page.locator('.feature-card', { hasText: 'Via-Sacra' }).click()
  await page.getByRole('button', { name: /^Forma mais breve/ }).click()
  await expect(page.locator('.rosary-line.is-now')).toHaveText('Em nome do Pai,')
  const next = page.getByRole('button', { name: 'Próxima oração' })
  for (let prayer = 0; prayer < 3; prayer += 1) await next.click()
  await expect(page.locator('.rosary-where')).toHaveText('1ª estação · Meditação')
  await expect(page.locator('.rosary-line.is-now')).toHaveText('depois de ter sido açoitado e coroado de espinhos,', { timeout: 6000 })
  await page.getByRole('button', { name: 'Fechar' }).click()
  await expect(page.getByRole('heading', { name: '1ª estação: Jesus é condenado à morte' })).toBeVisible()
  await page.getByRole('button', { name: 'Continuar de onde parou' }).click()
  await expect(page.locator('.rosary-where')).toHaveText('1ª estação · Meditação')
  await page.getByRole('button', { name: 'Fechar' }).click()
  await page.getByRole('button', { name: 'Voltar' }).click()
  await page.locator('.feature-card', { hasText: 'Rezar o terço' }).click()
  await page.getByRole('button', { name: /^Rezar o terço/ }).click()
  await page.getByRole('button', { name: 'Próxima oração' }).click()
  await page.getByRole('button', { name: 'Fechar' }).click()
  await page.locator('.tab-bar button', { hasText: 'Hoje' }).click()
  await expect(page.locator('.home-row', { hasText: 'Continuar o terço' })).toBeVisible()
  await expect(page.locator('.home-row', { hasText: 'Continuar a Via-Sacra' })).toBeVisible()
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

test('o terço continua na conta em que parou e corre sozinho', async ({ page }) => {
  await enter(page, { 'terco-parado': { conjunto: 'dolorosos', passo: 24, em: Date.parse('2027-01-02T09:00:00-03:00') } })
  await page.locator('.home-row', { hasText: 'Continuar o terço' }).click()
  await expect(page.locator('.rosary-where')).toHaveText('2º mistério · Ave-Maria 2 de 10')
  const now = page.locator('.rosary-line.is-now')
  await expect(now).toHaveText('Ave Maria, cheia de graça,')
  await expect(now).toHaveText('o Senhor é convosco;', { timeout: 6000 })
  await page.getByRole('button', { name: 'Pausar' }).click()
  const stopped = await now.textContent()
  await page.waitForTimeout(2500)
  await expect(now).toHaveText(stopped ?? '')
  await page.getByRole('button', { name: 'Próxima oração' }).click()
  await expect.poll(() => kept(page, 'terco-parado')).toContain('"passo":25')
})

test('o terço pausa ao sair do app, e tocar numa frase reza a partir dela', async ({ page }) => {
  await enter(page, { 'terco-parado': { conjunto: 'dolorosos', passo: 24, em: Date.parse('2027-01-02T09:00:00-03:00') } })
  await page.locator('.home-row', { hasText: 'Continuar o terço' }).click()
  await expect(page.getByRole('button', { name: 'Pausar' })).toBeVisible()
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, value: true })
    document.dispatchEvent(new Event('visibilitychange'))
  })
  await expect(page.getByRole('button', { name: 'Continuar', exact: true })).toBeVisible()
  await expect(page.locator('.rosary-prayer > .only-heard[role=status]')).toHaveText('Em pausa. Ave-Maria 2 de 10')
  await page.getByRole('button', { name: 'bendita sois vós entre as mulheres,' }).first().click()
  await expect(page.locator('.rosary-line.is-now')).toHaveText('bendita sois vós entre as mulheres,')
  await expect(page.locator('.rosary-line.is-now')).toContainText('Jesus.', { timeout: 8000 })
})

test('os botões do terço cabem na tela com a letra no máximo', async ({ page }) => {
  await enter(page, { 'terco-parado': { conjunto: 'dolorosos', passo: 24, em: Date.parse('2027-01-02T09:00:00-03:00') } })
  await page.locator('.home-row', { hasText: 'Continuar o terço' }).click()
  await page.addStyleTag({ content: ':root { font-size: 200% !important }' })
  const buttons = await page.locator('.rosary-controls button').all()
  for (const button of buttons) {
    const box = await button.boundingBox()
    expect(box?.x ?? -1).toBeGreaterThanOrEqual(0)
    expect((box?.x ?? 0) + (box?.width ?? 999)).toBeLessThanOrEqual(360)
  }
})

test('um terço parado ontem não volta', async ({ page }) => {
  await enter(page, { 'terco-parado': { conjunto: 'dolorosos', passo: 24, em: Date.parse('2027-01-01T20:00:00-03:00') } })
  await expect(page.locator('.home-row').first()).toBeVisible()
  await expect(page.locator('.home-row', { hasText: 'Continuar o terço' })).toHaveCount(0)
})
