import { expect, test, type Page } from '@playwright/test'
import { enter } from './app'

interface System {
  readonly places: { readonly duration: number; readonly position: number }[]
  readonly handlers: Record<string, MediaSessionActionHandler>
}

const beTheSystem = (page: Page) =>
  page.addInitScript(() => {
    const system: System = { places: [], handlers: {} }
    Object.assign(window, { system })
    MediaSession.prototype.setPositionState = ({ duration = 0, position = 0 } = {}) => void system.places.push({ duration, position })
    MediaSession.prototype.setActionHandler = (action, handler) => {
      if (handler) system.handlers[action] = handler
    }
  })

const press = (page: Page, action: MediaSessionAction, seekTime?: number) =>
  page.evaluate(([name, time]) => (window as unknown as { system: System }).system.handlers[name]({ action: name, seekTime: time }), [action, seekTime] as const)

const lastPlace = (page: Page) => page.evaluate(() => (window as unknown as { system: System }).system.places.at(-1))

const storyRow = (page: Page) => page.locator('.home-row', { hasText: 'Santo Estêvão' })
const player = (page: Page) => page.locator('.mini-player')

async function enterOnSaintStephen(page: Page): Promise<void> {
  await beTheSystem(page)
  await enter(page)
  await page.clock.setFixedTime(new Date('2026-12-26T12:00:00-03:00'))
  await page.reload()
  await page.getByRole('button', { name: 'Agora não', exact: true }).click()
}

test('a história do santo do dia toca em Hoje, com uma pausa só, e a linha leva ao texto', async ({ page }) => {
  await enterOnSaintStephen(page)
  await expect(storyRow(page)).toContainText('História do santo · 2 min')
  await storyRow(page).click()
  await expect(storyRow(page)).toContainText('Tocando agora · leia junto')
  await expect(player(page).getByRole('progressbar', { name: 'Tempo da gravação' })).toHaveAttribute('aria-valuetext', /de 2 minutos e 27 segundos$/)
  await expect(player(page)).toContainText('de 2:27')
  await expect(page.getByRole('button', { name: /Pausar/ })).toHaveCount(1)
  await player(page).getByRole('button', { name: 'Pausar' }).click()
  await expect(storyRow(page)).toContainText('Em pausa · leia a história')
  await player(page).getByRole('button', { name: 'Tocar' }).click()
  await storyRow(page).click()
  await expect(page.locator('.story-voice')).toContainText('sintéticas')
  await page.getByRole('button', { name: 'Pausar Santo Estêvão' }).click()
  await expect(page.getByRole('button', { name: /^Ouvir a história/ })).toBeVisible()
})

test('a tela bloqueada sabe o tempo e busca, dá para voltar uma frase, e no fim o tocador se fecha', async ({ page }) => {
  await enterOnSaintStephen(page)
  await storyRow(page).click()
  await expect.poll(() => lastPlace(page)).toMatchObject({ duration: expect.closeTo(147, 0) })
  await player(page).getByRole('button', { name: 'Pausar' }).click()
  await press(page, 'seekto', 62)
  await expect(player(page)).toContainText('1:02 de 2:27')
  await expect.poll(async () => (await lastPlace(page))?.position).toBeCloseTo(62, 1)
  await player(page).getByRole('button', { name: 'Voltar 10 segundos' }).click()
  await expect(player(page)).toContainText('0:52 de 2:27')
  await press(page, 'seekforward')
  await expect(player(page)).toContainText('1:22 de 2:27')
  await press(page, 'play')
  await press(page, 'seekto', 146)
  await expect(player(page)).toHaveCount(0, { timeout: 8_000 })
  await expect(storyRow(page)).toContainText('História do santo · 2 min')
})

test('se o arquivo falha, o aviso aparece mesmo com o tocador recolhido, e tentar de novo toca', async ({ page }) => {
  await enterOnSaintStephen(page)
  await page.locator('.home-row', { hasText: 'Canto do dia' }).click()
  await page.getByRole('button', { name: 'Recolher o player' }).click()
  await expect(page.locator('.player-bubble')).toBeFocused()
  await page.route('**/historias/*.ogg', (route) => route.abort())
  await storyRow(page).click()
  await expect(player(page).getByRole('status')).toHaveText('Não tocou. Tente de novo.')
  await expect(storyRow(page)).toContainText('Não tocou · leia a história')
  await page.unroute('**/historias/*.ogg')
  await player(page).getByRole('button', { name: 'Tentar de novo' }).click()
  await expect(storyRow(page)).toContainText('Tocando agora')
  await page.locator('.player-bubble').click()
  await expect(player(page)).toContainText(/0:0[1-9] de 2:27/)
})

test('o canto que acaba fica no tocador para ser ouvido outra vez', async ({ page }) => {
  await enterOnSaintStephen(page)
  await page.locator('.home-row', { hasText: 'Canto do dia' }).click()
  await expect(player(page).getByRole('button', { name: 'Voltar 10 segundos' })).toHaveCount(0)
  await press(page, 'seekto', 9_999)
  await player(page).getByRole('button', { name: 'Tocar' }).click()
  await expect(player(page)).toContainText(/0:0\d de/)
  await expect(player(page).getByRole('button', { name: 'Pausar' })).toBeVisible()
})
