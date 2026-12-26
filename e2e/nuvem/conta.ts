import { expect, type Page } from '@playwright/test'

export const PASSWORD = 'segredo-bom'

export async function fillPassword(page: Page, email: string, password = PASSWORD): Promise<void> {
  await page.getByLabel('E-mail', { exact: true }).fill(email)
  await page.getByLabel('Senha', { exact: true }).fill(password)
}

export async function fillBirth(page: Page, dia: string, mes: string, ano: string): Promise<void> {
  await page.getByLabel('Dia', { exact: true }).fill(dia)
  await page.getByLabel('Mês', { exact: true }).fill(mes)
  await page.getByLabel('Ano', { exact: true }).fill(ano)
}

export async function acceptAll(page: Page): Promise<void> {
  await page.getByLabel('Aceito as regras de uso', { exact: false }).check()
  await page.getByLabel('Autorizo a Claritas', { exact: false }).check()
}

export async function createAccount(page: Page, email: string, nome = 'Teresa'): Promise<void> {
  await page.getByRole('button', { name: 'Usar e-mail e senha' }).click()
  await page.getByRole('button', { name: 'Criar conta' }).click()
  await fillPassword(page, email)
  await page.getByRole('button', { name: 'Criar conta' }).click()
  await page.getByLabel('Seu nome no mural').fill(nome)
  await fillBirth(page, '5', '10', '2000')
  await acceptAll(page)
  await page.getByRole('button', { name: 'Pronto' }).click()
  await expect(page.getByRole('heading', { name: 'Sua conta' })).toBeVisible()
}

export async function enterAccount(page: Page, email: string): Promise<void> {
  await page.getByRole('button', { name: 'Usar e-mail e senha' }).click()
  await fillPassword(page, email)
  await page.getByRole('button', { name: 'Entrar', exact: true }).click()
}

export async function openAccount(page: Page): Promise<void> {
  await page.locator('.menu-button:visible').first().click()
  await page.locator('.menu-item', { hasText: 'Ajustes' }).click()
  await page.locator('.account-row').click()
}

export interface CloudCopy {
  readonly versao: number
  readonly caderno: Readonly<Record<string, { readonly antes: string }>>
}

export async function copyInCloud(page: Page): Promise<CloudCopy | null> {
  return page.evaluate(() => {
    const read = (key: string) => JSON.parse(localStorage.getItem(`simulada:${key}`) ?? 'null')
    const copy = read('copias')?.[read('dentro')?.id]
    return copy ? { versao: copy.versao, caderno: JSON.parse(copy.dados).caderno } : null
  })
}

export function note(date: string, antes: string) {
  return { [date]: { date, antes, durante: '', depois: '', updatedAt: '2027-01-01T10:00:00.000Z' } }
}

export function emailsInCloud(page: Page): Promise<readonly string[]> {
  return page.evaluate(() => {
    const accounts = JSON.parse(localStorage.getItem('simulada:contas') ?? '{}') as Record<string, { email: string }>
    return Object.values(accounts).map(({ email }) => email).toSorted()
  })
}
