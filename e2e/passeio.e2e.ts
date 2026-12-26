import { expect, test, type Page } from '@playwright/test'
import { TOURS, tourKey } from '../src/home/tours'
import app from '../package.json' with { type: 'json' }
import { enter, kept, openMenu } from './app'

const balloon = (page: Page) => page.locator('dialog.tour[open]')

async function firstAccess(page: Page): Promise<void> {
  await page.clock.setFixedTime(new Date('2027-01-20T10:00:00-03:00'))
  await page.goto('/')
  await page.getByRole('button', { name: 'Pular', exact: true }).click()
}

async function followTour(page: Page, texts: readonly string[]): Promise<void> {
  for (const [index, text] of texts.entries()) {
    await expect(balloon(page).locator('.tour-text')).toContainText(text)
    const hole = await page.locator('.tour-hole').boundingBox()
    expect(hole?.height, text).toBeGreaterThan(20)
    await balloon(page).getByRole('button', { name: index === texts.length - 1 ? 'Entendi' : 'Próximo' }).click()
  }
  await expect(balloon(page)).toHaveCount(0)
}

test('quem entra pela primeira vez vê onde fica cada coisa, uma vez em cada lugar', async ({ page }) => {
  await firstAccess(page)
  await followTour(page, TOURS.hoje.map(({ text }) => text))
  for (const [tab, name] of [['santos', 'Santos'], ['missario', 'Missário'], ['oracoes', 'Orações'], ['aprender', 'Aprender']] as const) {
    await page.locator('.tab-bar').getByRole('button', { name }).click()
    await followTour(page, TOURS[tab].map(({ text }) => text))
  }
  await page.locator('.menu-button:visible').first().click()
  await followTour(page, TOURS.menu.filter(({ focus }) => !focus.includes('Mural')).map(({ text }) => text))
  await expect(page.locator('dialog.side-menu[open]')).toBeVisible()
  expect(await page.evaluate(() => [document.querySelector('.side-menu-panel')?.scrollTop, document.activeElement?.closest('.side-menu') !== null])).toEqual([0, true])
  expect(await kept(page, 'preferencias')).toContain(tourKey('menu'))
  await page.reload()
  await expect(page.locator('.tab-bar')).toBeVisible()
  await page.waitForTimeout(600)
  await expect(balloon(page)).toHaveCount(0)
})

test('os Ajustes dizem a versão do app', async ({ page }) => {
  await enter(page)
  await openMenu(page, 'Ajustes')
  await expect(page.locator('.about')).toContainText(`Versão ${app.version}`)
})

test('dá para pular o passeio e rever nos Ajustes', async ({ page }) => {
  await firstAccess(page)
  await balloon(page).getByRole('button', { name: 'Pular' }).click()
  await expect(balloon(page)).toHaveCount(0)
  await page.locator('.menu-button:visible').first().click()
  await balloon(page).getByRole('button', { name: 'Pular' }).click()
  await page.locator('.menu-item', { hasText: 'Ajustes' }).click()
  await page.getByRole('button', { name: 'Rever o tutorial das telas' }).click()
  await expect(balloon(page).locator('.tour-text')).toContainText(TOURS.hoje[0].text)
})
