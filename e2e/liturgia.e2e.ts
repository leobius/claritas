import { expect, test, type Page } from '@playwright/test'
import { enter, goBack, openMenu } from './app'

const EPIPHANY = '2027-01-03'
const HOLY_THURSDAY = '2027-03-25'
const EASTER_VIGIL = '2027-03-27'
const WITH_REFLECTION = '2026-12-27'
const WITHOUT_REFLECTION = '2026-12-14'
const SMALLEST_TARGET = 48

const title = (page: Page) => page.getByRole('heading', { level: 1 })
const tab = (page: Page, name: string) => page.locator('.reading-tab', { hasText: name })

async function openMissal(page: Page, dateKey?: string): Promise<void> {
  await enter(page)
  await page.locator('.tab-bar').getByText('Missário').click()
  if (dateKey) await page.getByLabel('Escolher outra data').fill(dateKey)
}

async function useHugeText(page: Page): Promise<void> {
  await page.addStyleTag({ content: ':root { font-size: 200% !important }' })
  await page.evaluate(() => (document.documentElement.dataset.texto = 'enorme'))
}

const crowdedNumbers = (page: Page) =>
  page.locator('.gospel-verse:visible').evaluateAll((verses) =>
    verses.flatMap((verse) => {
      const number = verse.querySelector('.gospel-number')
      if (!number || getComputedStyle(number).display === 'none' || getComputedStyle(number).color === 'rgba(0, 0, 0, 0)') return []
      const words = document.createRange()
      words.selectNodeContents(verse)
      words.setStartAfter(number)
      const place = number.getBoundingClientRect()
      const [line] = words.getClientRects()
      const isApart = place.right <= line.left + 1 || place.bottom <= line.top + 1 || line.bottom <= place.top + 1
      return isApart && place.right <= window.innerWidth ? [] : [number.textContent]
    }),
  )

const reading = (page: Page, text: string) => page.locator('.missal-reading', { hasText: text })

test('cada leitura do Missário abre no lugar certo, e a próxima vem no fim', async ({ page }) => {
  await openMissal(page)
  await reading(page, '1ª leitura').click()
  await expect(title(page)).toHaveText('1ª João')
  await expect(page.getByText('Liturgia de 2 de janeiro')).toBeVisible()
  await expect(page.locator('.gospel-verse').first()).toContainText('Quem é mentiroso')
  await expect(page.getByText('Graças a Deus.')).toBeVisible()
  await page.locator('.next-reading').click()
  await expect(title(page)).toHaveText('Salmo')
  await expect(page.locator('.psalm-line').first()).toContainText('Cantai ao Senhor um cântico novo,')
  await expect(page.locator('.gospel-closing')).toHaveCount(0)
  await page.locator('.next-reading').click()
  await expect(title(page)).toHaveText('João')
  await expect(page.getByText('Glória a vós, Senhor.')).toBeVisible()
  await expect(page.locator('.next-reading')).toHaveCount(0)
  await goBack(page)
  await expect(title(page)).toHaveText('Missário')
})

test('as quatro leituras de um domingo cabem numa linha, com alvo de toque grande', async ({ page }) => {
  await openMissal(page, EPIPHANY)
  await page.locator('.gospel-open').click()
  await expect(tab(page, 'Evangelho')).toHaveAttribute('aria-current', 'page')
  const boxes = await page.locator('.reading-tab').evaluateAll((tabs) => tabs.map((item) => item.getBoundingClientRect().toJSON()))
  expect(boxes).toHaveLength(4)
  expect(new Set(boxes.map(({ top }) => top)).size).toBe(1)
  expect(boxes.every(({ left, right, height }) => left >= 0 && right <= 360 && height >= SMALLEST_TARGET)).toBe(true)
  await tab(page, '2ª leitura').click()
  await expect(title(page)).toHaveText('Efésios')
  await expect(page.getByText('Graças a Deus.')).toBeVisible()
})

test('a reflexão vem depois do Evangelho, e só no dia que tem', async ({ page }) => {
  await openMissal(page, WITH_REFLECTION)
  await page.locator('.gospel-open').click()
  await expect(page.getByRole('heading', { name: 'Reflexão do dia' })).toBeVisible()
  await expect(page.locator('.reflection-author')).toContainText('Santo Ambrósio')
  await expect(page.locator('.reflection-source')).toContainText('Tradução nossa.')
  await tab(page, '1ª leitura').click()
  await expect(page.getByText('Graças a Deus.')).toBeVisible()
  await expect(page.locator('.reflection')).toHaveCount(0)
  await goBack(page)
  await page.getByLabel('Escolher outra data').fill(WITHOUT_REFLECTION)
  await page.locator('.gospel-open').click()
  await expect(page.getByText('Releia devagar.')).toBeVisible()
  await expect(page.locator('.reflection')).toHaveCount(0)
})

test('a Vigília Pascal abre cada uma das leituras, seguida do seu salmo', async ({ page }) => {
  await openMissal(page, EASTER_VIGIL)
  await reading(page, 'Baruc').click()
  await expect(title(page)).toHaveText('Baruc')
  await expect(page.locator('.reading-number[aria-current]')).toHaveText('6')
  await page.locator('.next-reading').click()
  await expect(page.locator('.page-intro')).toHaveText('18(19B),8.9.10.11')
  await tab(page, 'Leituras').click()
  await expect(title(page)).toHaveText('Baruc')
  await page.locator('.reading-number', { hasText: '1' }).click()
  await page.getByRole('button', { name: '1,1.26-31a' }).click()
  await expect(page.locator('.gospel-group')).toHaveCount(2)
})

test('quando a Bíblia do app conta diferente, abre o trecho certo e diz onde ele está', async ({ page }) => {
  await openMissal(page, HOLY_THURSDAY)
  await reading(page, 'Salmo').click()
  await expect(page.locator('.page-intro')).toHaveText('115(116B),12-13.15-16.17-18')
  await expect(page.locator('.psalm-line').first()).toContainText('Mas que poderei retribuir ao Senhor')
  await expect(page.locator('.reading-source')).toContainText('Na Bíblia do app, este trecho está em Salmo 115,3-4.6-9.')
  await page.getByRole('button', { name: 'Ver na Bíblia' }).click()
  await expect(title(page)).toHaveText('Salmo 115')
  await goBack(page)
  await expect(title(page)).toHaveText('Salmo')
})

test('sem o texto, mostra a citação e o caminho para a Bíblia', async ({ page }) => {
  await page.route('**/assets/isaias-*', (route) => route.abort())
  await openMissal(page, EPIPHANY)
  await reading(page, 'Isaías').click()
  await expect(page.getByText('Procure na Bíblia: Isaías 60,1-6.')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Abrir na Bíblia' })).toBeVisible()
  await expect(page.locator('.gospel-verse')).toHaveCount(0)
  await expect(page.locator('.gospel-closing')).toHaveCount(0)
})

test('com a letra enorme nada da liturgia sai da tela', async ({ page }) => {
  await openMissal(page, EPIPHANY)
  await useHugeText(page)
  const outside = () =>
    page.locator('.readings-card *, .gospel-page *').evaluateAll((items) =>
      items.filter((item) => !item.closest('.icon')).filter((item) => item.getBoundingClientRect().right > window.innerWidth + 1).map((item) => item.className),
    )
  expect(await outside()).toEqual([])
  await page.locator('.gospel-open').click()
  for (const name of ['Evangelho', '1ª leitura', 'Salmo', '2ª leitura']) {
    await tab(page, name).click()
    await expect(page.locator('.gospel-verse').first()).toBeVisible()
    expect(await outside()).toEqual([])
  }
})

for (const [place, wide] of [['Js 15', '22-32'], ['Sl 118', '100']]) {
  test(`o número do versículo não encosta no texto em ${place}`, async ({ page }) => {
    await enter(page, { 'biblia-parada': `"${place}"` })
    await openMenu(page, 'Bíblia')
    await page.locator('.home-row:visible', { hasText: 'Continuar de onde parou' }).click()
    await expect(page.locator('.gospel-number:visible', { hasText: wide })).toBeVisible()
    expect(await crowdedNumbers(page)).toEqual([])
    await useHugeText(page)
    expect(await crowdedNumbers(page)).toEqual([])
  })
}

test('na leitura que muda de capítulo, o número cabe ao lado do texto', async ({ page }) => {
  await openMissal(page, EASTER_VIGIL)
  await reading(page, '14,15').click()
  await expect(page.locator('.gospel-number', { hasText: '15,1' })).toBeVisible()
  expect(await crowdedNumbers(page)).toEqual([])
  await useHugeText(page)
  expect(await crowdedNumbers(page)).toEqual([])
})
