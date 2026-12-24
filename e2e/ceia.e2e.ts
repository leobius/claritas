import { expect, test, type Page } from '@playwright/test'
import { enter } from './app'

const EVE = '2026-12-24T21:30:00-03:00'

async function openSupper(page: Page, name: string): Promise<void> {
  await enter(page)
  await page.clock.setFixedTime(new Date(EVE))
  await page.reload()
  await page.getByRole('button', { name: 'Ver a oração da ceia' }).click()
  await page.locator('.guided-option', { hasText: name }).click()
}

const goOn = (page: Page) => page.getByRole('button', { name: 'Continuar', exact: true }).click()
const scene = (page: Page) => page.locator('.crib-scene')

test('a ceia vai do sinal da cruz ao "Noite feliz", com o Menino na manjedoura', async ({ page }) => {
  await openSupper(page, 'A ceia de Natal')
  await expect(page.getByRole('heading', { name: 'Reunir todo mundo' })).toBeVisible()
  await expect(page.locator('.tab-bar')).toBeHidden()
  await goOn(page)
  await expect(page.getByText('Quem lê · 1 de 6')).toBeVisible()
  for (let part = 0; part < 6; part += 1) await goOn(page)
  await expect(scene(page)).not.toHaveAttribute('aria-label', /Menino Jesus/)
  await page.getByRole('button', { name: 'Colocar o Menino na manjedoura' }).click()
  await expect(scene(page)).toHaveAttribute('aria-label', /Maria e José.*Menino Jesus na manjedoura/)
  for (let part = 0; part < 5; part += 1) await goOn(page)
  await expect(page.getByRole('button', { name: 'Tocar para cantar junto' })).toBeVisible()
  await page.getByRole('button', { name: 'Amém', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Como rezar na hora da ceia' })).toBeVisible()
})

test('tocar na manjedoura coloca o Menino, e tocar na cena em outro passo não vira a página', async ({ page }) => {
  await openSupper(page, 'A ceia em dois minutos')
  await scene(page).click()
  await expect(page.getByRole('heading', { name: 'Chamar com leveza' })).toBeVisible()
  await goOn(page)
  await page.locator('.immersive-tap').click()
  await expect(scene(page)).toHaveAttribute('aria-label', /Menino Jesus na manjedoura/)
  await expect(page.getByRole('button', { name: 'Tocar Noite feliz' })).toBeVisible()
})

test('a música do Menino não invade o passo seguinte, e voltar não tira o Menino da manjedoura', async ({ page }) => {
  await openSupper(page, 'A ceia em dois minutos')
  await goOn(page)
  await page.getByRole('button', { name: 'Colocar o Menino na manjedoura' }).click()
  await page.getByRole('button', { name: 'Tocar Noite feliz' }).click()
  await expect(page.getByRole('button', { name: 'Pausar Noite feliz' })).toBeVisible()
  await goOn(page)
  await page.getByRole('button', { name: 'Fechar' }).click()
  await expect(page.locator('.mini-player')).toHaveCount(0)
  await page.locator('.guided-option', { hasText: 'A ceia em dois minutos' }).click()
  await page.getByRole('button', { name: 'Voltar' }).click()
  await expect(scene(page)).toHaveAttribute('aria-label', /Menino Jesus na manjedoura/)
  await expect(page.getByRole('button', { name: 'Tocar Noite feliz' })).toBeVisible()
})

test('o cartão "Para agora" abre a ceia, e o Menino colocado nela fica no presépio da casa', async ({ page }) => {
  await enter(page)
  await page.clock.setFixedTime(new Date(EVE))
  await page.reload()
  await page.getByRole('button', { name: 'Agora não' }).click()
  await page.locator('.moment-card', { hasText: 'A ceia de Natal' }).click()
  for (let part = 0; part < 7; part += 1) await goOn(page)
  await page.getByRole('button', { name: 'Colocar o Menino na manjedoura' }).click()
  await page.getByRole('button', { name: 'Fechar' }).click()
  await page.getByRole('button', { name: /Quem vai puxar a oração/ }).click()
  await page.locator('.segmented button', { hasText: 'Natal' }).click()
  await expect(scene(page)).toHaveAttribute('aria-label', /Maria e José.*Menino Jesus na manjedoura/)
})

test('no presépio da noite de Natal o Menino nunca aparece sem Maria e José', async ({ page }) => {
  await enter(page)
  await page.clock.setFixedTime(new Date(EVE))
  await page.reload()
  await page.getByRole('button', { name: 'Ver a oração da ceia' }).click()
  await page.locator('.segmented button', { hasText: 'Natal' }).click()
  await page.locator('.gesture-card', { hasText: 'Colocar o Menino' }).click()
  await expect(scene(page)).toHaveAttribute('aria-label', /Maria e José.*Menino Jesus na manjedoura/)
})
