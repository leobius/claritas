import { expect, test, type Page } from '@playwright/test'
import { enter } from './app'

interface Heard {
  readonly starts: { readonly loop: boolean; readonly from: number; readonly to: number }[]
  readonly gains: GainNode[]
}

const listen = (page: Page) =>
  page.addInitScript(() => {
    const heard: Heard = { starts: [], gains: [] }
    Object.assign(window, { heard })
    const { start } = AudioBufferSourceNode.prototype
    AudioBufferSourceNode.prototype.start = function (...when) {
      heard.starts.push({ loop: this.loop, from: this.loopStart, to: this.loopEnd })
      return start.apply(this, when)
    }
    const { createGain } = AudioContext.prototype
    AudioContext.prototype.createGain = function () {
      const gain = createGain.call(this)
      heard.gains.push(gain)
      return gain
    }
  })

const heardIn = (page: Page) =>
  page.evaluate(() => {
    const { starts, gains } = (window as unknown as { heard: Heard }).heard
    return { starts, volume: Number((gains.at(-1)?.gain.value ?? -1).toFixed(2)) }
  })

const openPart = async (page: Page, name: string) => {
  const list = page.locator('.mass-parts')
  if ((await list.getAttribute('open')) === null) await list.locator('summary').click()
  await list.getByRole('button', { name, exact: true }).click()
}

test('o órgão de fundo liga pelo botão, cala na Oração Eucarística e volta sem recomeçar', async ({ page }) => {
  const once = [{ loop: true, from: 1, to: 289 }]
  await listen(page)
  await enter(page)
  await page.locator('.tab-bar button', { hasText: 'Aprender' }).click()
  await page.getByRole('button', { name: 'A Santa Missa', exact: true }).click()
  expect(await heardIn(page)).toEqual({ starts: [], volume: -1 })

  await page.getByRole('button', { name: 'Som: Sem som' }).click()
  await expect.poll(() => heardIn(page), { timeout: 10_000 }).toEqual({ starts: once, volume: 0.4 })
  await openPart(page, 'Oração Eucarística e epiclese')
  await expect.poll(() => heardIn(page), { timeout: 6_000 }).toEqual({ starts: once, volume: 0 })
  await openPart(page, 'Pai-Nosso')
  await expect.poll(() => heardIn(page), { timeout: 6_000 }).toEqual({ starts: once, volume: 0.4 })
  await page.getByRole('button', { name: 'Som: Órgão ao fundo' }).click()
  await expect.poll(() => heardIn(page), { timeout: 6_000 }).toEqual({ starts: once, volume: 0 })
})

test('se a música não carrega, o botão volta para "Sem som"', async ({ page }) => {
  await page.route('**/sons/fundo.ogg', (route) => route.abort())
  await enter(page)
  await page.locator('.tab-bar button', { hasText: 'Aprender' }).click()
  await page.getByRole('button', { name: 'A Santa Missa', exact: true }).click()
  await page.getByRole('button', { name: 'Som: Sem som' }).click()
  await expect(page.getByRole('status').filter({ hasText: 'Órgão ao fundo' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Som: Sem som' })).toBeVisible()
})
