import { expect, test, type Page } from '@playwright/test'
import { enter } from './app'

const WHATSAPP_LONGEST_SIDE = 1600

interface Sent {
  readonly name: string
  readonly width: number
  readonly height: number
}

async function shareToday(page: Page, date: string): Promise<readonly Sent[]> {
  await enter(page)
  await page.evaluate(() => {
    Object.assign(navigator, {
      canShare: () => true,
      share: async ({ files }: { files: File[] }) => {
        const sent = await Promise.all(files.map(async (file) => {
          const { width, height } = await createImageBitmap(file)
          return { name: file.name, width, height }
        }))
        Object.assign(window, { sent })
      },
    })
  })
  await page.clock.setFixedTime(new Date(`${date}T10:00:00-03:00`))
  await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')))
  await page.getByRole('button', { name: 'Mensagem do dia' }).click()
  await page.getByRole('button', { name: 'Compartilhar', exact: true }).click()
  await page.waitForFunction(() => 'sent' in window)
  return page.evaluate(() => (window as unknown as { sent: Sent[] }).sent)
}

test('a mensagem de um dia comum vai numa imagem só, que o WhatsApp não encolhe', async ({ page }) => {
  const sent = await shareToday(page, '2027-01-12')
  expect(sent).toEqual([{ name: 'mensagem-do-dia.png', width: 1200, height: WHATSAPP_LONGEST_SIDE }])
})

test('um dia de muitos costumes vai em várias imagens, em vez de uma tira comprida', async ({ page }) => {
  const sent = await shareToday(page, '2027-02-10')
  expect(sent.length).toBeGreaterThan(1)
  expect(sent.map((image) => image.name)).toEqual(sent.map((_, index) => `mensagem-do-dia-${index + 1}.png`))
  sent.forEach(({ width, height }) => expect(Math.max(width, height)).toBeLessThanOrEqual(WHATSAPP_LONGEST_SIDE))
})
