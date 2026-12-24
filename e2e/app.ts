import { expect, type Page } from '@playwright/test'
import { TOURS, tourKey, type TourId } from '../src/home/tours'

export const TODAY = '2027-01-02'

const NOTICES = ['natal', 'caminho', 'noite', 'natal-dia', 'reis']
const PREFERENCES = { homeLayout: 2, onboardingSeen: true, toursSeen: Object.keys(TOURS).map((id) => tourKey(id as TourId)), noticesSeen: NOTICES, name: '', textSize: 'normal', devotionId: null, widgets: [] }

type Kept = Readonly<Record<string, unknown>>

export async function enter(page: Page, kept: Kept = {}): Promise<void> {
  await page.clock.setFixedTime(new Date(`${TODAY}T10:00:00-03:00`))
  const items = Object.entries({ preferencias: PREFERENCES, ...kept }).map(([key, value]) => [`missario:${key}`, typeof value === 'string' ? value : JSON.stringify(value)])
  await page.addInitScript((entries) => {
    if (sessionStorage.getItem('pronto')) return
    sessionStorage.setItem('pronto', 'sim')
    entries.forEach(([key, value]) => localStorage.setItem(key, value))
  }, items)
  await page.goto('/')
  await expect(page.locator('.tab-bar')).toBeVisible()
  await closeNotice(page)
}

export async function closeNotice(page: Page): Promise<void> {
  const later = page.locator('dialog[open]').getByRole('button', { name: 'Agora não', exact: true })
  await later.click({ timeout: 1500 }).catch(() => undefined)
}

export async function goBack(page: Page): Promise<void> {
  await page.locator('button[aria-label="Voltar"]:visible').first().click()
}

export async function openMenu(page: Page, item: string): Promise<void> {
  await page.locator('.menu-button:visible').first().click()
  await page.locator('.menu-item', { hasText: item }).click()
}

export async function kept(page: Page, key: string): Promise<string> {
  return page.evaluate((name) => localStorage.getItem(`missario:${name}`) ?? '', key)
}
