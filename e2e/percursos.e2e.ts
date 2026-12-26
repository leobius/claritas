import { expect, test, type Page } from '@playwright/test'
import { enter, goBack, kept, openMenu, PREFERENCES } from './app'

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
  await page.locator('dialog.tour').getByRole('button', { name: 'Pular' }).click()
  await expect(page.locator('.tab-bar')).toBeVisible()
  await expect(page.locator('dialog[open]')).toHaveCount(0)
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

test('Hoje conta os dias para a próxima festa e para a do santo de devoção', async ({ page }) => {
  await enter(page, { preferencias: { ...PREFERENCES, devotionId: 'sao-sebastiao' } })
  await expect(page.locator('.home-row', { hasText: 'São Sebastião' })).toContainText('Seu santo de devoção · festa em 18 dias')
  await expect(page.locator('.home-row', { hasText: 'Próxima festa · amanhã' })).toContainText('Epifania')
  await page.locator('.menu-button').first().click()
  await expect(page.locator('.menu-patron')).toContainText('Faltam 18 dias para a festa')
})

test('a festa do santo de devoção espera no menu enquanto está longe', async ({ page }) => {
  await enter(page, { preferencias: { ...PREFERENCES, devotionId: 'sao-jose' } })
  await expect(page.locator('.home-row', { hasText: 'Próxima festa' })).toBeVisible()
  await expect(page.locator('.home-row', { hasText: 'santo de devoção' })).toHaveCount(0)
  await page.locator('.menu-button').first().click()
  await expect(page.locator('.menu-patron')).toContainText('Faltam 76 dias para a festa')
})

test('o Terço do Aprender abre a tela de rezar o terço', async ({ page }) => {
  await enter(page)
  await page.locator('.tab-bar button', { hasText: 'Aprender' }).click()
  await page.getByRole('button', { name: 'Terço', exact: true }).click()
  await expect(page.locator('h1:focus')).toHaveText('Rezar o terço')
})

test('a busca acha em todo o app e guarda o que foi escrito', async ({ page }) => {
  await enter(page)
  await page.locator('.menu-button').first().click()
  await page.getByRole('button', { name: 'Buscar' }).click()
  await page.getByRole('searchbox').fill('fogueira')
  await page.getByRole('button', { name: /^Fogueira e mastro de São João/ }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Fogueira e mastro de São João' })).toBeVisible()
  await page.getByRole('button', { name: 'Voltar' }).click()
  await expect(page.getByRole('searchbox')).toHaveValue('fogueira')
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

test('os cartões de Hoje não cortam palavra com a letra no máximo', async ({ page }) => {
  await enter(page)
  await page.addStyleTag({ content: ':root { font-size: 200% !important }' })
  await page.evaluate(() => (document.documentElement.dataset.texto = 'enorme'))
  const cut = await page.locator('.home-tiles > *').evaluateAll((tiles) => tiles.filter((tile) => tile.scrollWidth > tile.clientWidth || tile.getBoundingClientRect().right > innerWidth).length)
  expect(cut).toBe(0)
})

test('o que a avó contou fica guardado no costume', async ({ page }) => {
  await enter(page)
  await openMenu(page, 'Costumes e tradições')
  await expect(page.getByRole('heading', { name: 'Nesta época' })).toBeVisible()
  await page.locator('.custom-row', { hasText: 'Folia de Reis' }).click()
  await page.getByLabel('O que contaram').fill('O vô tocava caixa em Minas.')
  await page.reload()
  await expect(page.locator('.tab-bar')).toBeVisible()
  await expect(page.locator('dialog[open]')).toHaveCount(0)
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
  await page.getByRole('button', { name: 'Língua: Português' }).click()
  await expect(page.locator('.rosary-meaning')).toBeVisible()
  const buttons = await page.locator('.rosary-controls button, .rosary-bar button').all()
  for (const button of buttons) {
    const box = await button.boundingBox()
    expect(box?.x ?? -1).toBeGreaterThanOrEqual(0)
    expect((box?.x ?? 0) + (box?.width ?? 999)).toBeLessThanOrEqual(360)
  }
})

test('o Evangelho do dia abre com o texto e leva ao caderno', async ({ page }) => {
  await enter(page)
  await page.locator('.gospel-tile').click()
  await expect(page.getByRole('heading', { level: 1, name: 'João' })).toBeVisible()
  await expect(page.locator('.gospel-verse').first()).toContainText('Este foi o testemunho de João')
  await expect(page.getByText('Glória a vós, Senhor.')).toBeVisible()
  await page.getByRole('button', { name: 'Escrever no caderno' }).click()
  await expect(page.getByRole('heading', { name: 'Caderno da Santa Missa' })).toBeVisible()
})

const openMissal = (page: Page) => page.locator('.tab-bar button', { hasText: 'Missário' }).click()

test('no Missário o Evangelho cabe na primeira tela, mesmo com segunda leitura', async ({ page }) => {
  await enter(page)
  await openMissal(page)
  await page.locator('.week-strip button').first().click()
  await expect(page.getByText('2ª leitura')).toBeVisible()
  const [gospel, tabs] = await Promise.all([page.locator('.gospel-open').boundingBox(), page.locator('.tab-bar').boundingBox()])
  expect((gospel?.y ?? 999) + (gospel?.height ?? 999)).toBeLessThanOrEqual(tabs?.y ?? 0)
  await page.locator('.gospel-open').click()
  await expect(page.getByText('Glória a vós, Senhor.')).toBeVisible()
})

test('as partes do Missário aparecem inteiras num celular estreito', async ({ page }) => {
  await enter(page)
  await openMissal(page)
  const [last, row] = await Promise.all([page.locator('.segment', { hasText: 'Caderno' }).boundingBox(), page.locator('.page:visible .segmented').boundingBox()])
  expect((last?.x ?? 0) + (last?.width ?? 999)).toBeLessThanOrEqual((row?.x ?? 0) + (row?.width ?? 0))
})

test('os costumes e as orações do dia abrem na mensagem, a partir do Missário', async ({ page }) => {
  await enter(page)
  await openMissal(page)
  await expect(page.locator('.costume')).toHaveCount(0)
  await page.getByRole('button', { name: /^Mensagem do dia/ }).click()
  const message = page.locator('dialog.card-dialog[open]')
  await expect(message.locator('.costume').first()).toBeVisible()
  await expect(message.locator('.pray-item').first()).toBeVisible()
  await message.getByRole('button', { name: 'Fechar' }).click()
  await page.getByRole('button', { name: /^Anotar no caderno/ }).click()
  await expect(page.getByRole('heading', { name: 'Caderno da Santa Missa' })).toBeVisible()
})

test('nada sai da tela do Missário com a letra no máximo', async ({ page }) => {
  await enter(page)
  await openMissal(page)
  await page.addStyleTag({ content: ':root { font-size: 200% !important }' })
  for (const tab of ['O dia', 'Missa tridentina', 'Caderno']) {
    await page.locator('.segment', { hasText: tab }).click()
    await page.locator('.page:visible details').evaluateAll((all) => all.forEach((el) => el.setAttribute('open', '')))
    const outside = await page.locator('.page:visible :is(.day-summary, .panel, .day-picker) *').evaluateAll((els) => els.filter((el) => el.getBoundingClientRect().right > innerWidth + 1).length)
    expect(outside, tab).toBe(0)
  }
})

test('com a voz, a frase acesa segue a gravação', async ({ page }) => {
  await enter(page)
  await page.locator('.tab-bar button', { hasText: 'Orações' }).click()
  await page.locator('.feature-card', { hasText: 'Rezar o terço' }).click()
  await page.getByRole('button', { name: 'Voz junto' }).click()
  await expect(page.getByText('As vozes são sintéticas, feitas por computador.')).toBeVisible()
  await page.getByRole('button', { name: /^Rezar o terço/ }).click()
  await expect(page.locator('.rosary-line.is-now')).toHaveText('Creio em Deus Pai todo-poderoso,', { timeout: 12_000 })
  const [voice, play] = await Promise.all([page.getByRole('button', { name: 'Voz: Voz junto' }).boundingBox(), page.locator('.rosary-play').boundingBox()])
  expect(Math.abs((voice?.y ?? 0) + (voice?.height ?? 0) / 2 - (play?.y ?? 0) - (play?.height ?? 0) / 2)).toBeLessThan(4)
})

test('um terço parado ontem não volta', async ({ page }) => {
  await enter(page, { 'terco-parado': { conjunto: 'dolorosos', passo: 24, em: Date.parse('2027-01-01T20:00:00-03:00') } })
  await expect(page.locator('.home-row').first()).toBeVisible()
  await expect(page.locator('.home-row', { hasText: 'Continuar o terço' })).toHaveCount(0)
})

test('a frase embaixo do título é do santo do dia, e na Epifania não aparece a de outro santo', async ({ page }) => {
  const hero = page.locator('.day-hero-text')
  await enter(page)
  await expect(hero.getByRole('heading', { name: /São Basílio Magno/ })).toBeVisible()
  await expect(hero.locator('.day-hero-hook')).toBeVisible()
  await expect(hero.getByRole('button', { name: 'Conhecer' })).toBeVisible()
  await page.clock.setFixedTime(new Date('2027-01-03T10:00:00-03:00'))
  await page.reload()
  await expect(hero.getByRole('heading', { name: 'Epifania do Senhor' })).toBeVisible()
  await expect(hero.locator('.day-hero-hook')).toHaveCount(0)
  await expect(hero.getByRole('button', { name: 'Conhecer' })).toHaveCount(0)
})
