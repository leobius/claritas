import { expect, test } from '@playwright/test'
import { enter } from '../app'
import { acceptAll, fillBirth, fillPassword } from './conta'

const FIRST_TIME = { preferencias: { homeLayout: 2, onboardingSeen: false } }
const ACCOUNT = 'Leve suas anotações para qualquer celular'

test('no primeiro acesso, a conta é oferecida e dá para seguir sem ela', async ({ page }) => {
  await enter(page, FIRST_TIME)
  await page.locator('.opening-body').getByRole('button', { name: 'Entrar', exact: true }).click()
  await page.getByRole('button', { name: 'Continuar', exact: true }).click()
  await expect(page.getByRole('heading', { name: ACCOUNT })).toBeFocused()
  await expect(page.getByRole('button', { name: 'Entrar com Google' })).toBeInViewport({ ratio: 1 })
  await expect(page.getByRole('button', { name: 'Continuar sem conta' })).toBeInViewport({ ratio: 1 })
  await page.getByRole('button', { name: 'Continuar sem conta' }).click()
  await expect(page.getByRole('heading', { name: 'O que trouxe você aqui?' })).toBeVisible()
})

test('quem pula a entrada vê a conta uma vez e cai no app', async ({ page }) => {
  await enter(page, FIRST_TIME)
  await page.getByRole('button', { name: 'Pular' }).click()
  await expect(page.getByRole('heading', { name: ACCOUNT })).toBeVisible()
  await page.getByRole('button', { name: 'Continuar sem conta' }).click()
  await expect(page.locator('.opening')).toHaveCount(0)
})

test('cria a conta na entrada, lendo as regras sem perder o que escreveu', async ({ page }) => {
  await enter(page, FIRST_TIME)
  await page.locator('.opening-body').getByRole('button', { name: 'Entrar', exact: true }).click()
  await page.getByRole('button', { name: 'Continuar', exact: true }).click()
  await page.getByRole('button', { name: 'Usar e-mail e senha' }).click()
  await page.getByRole('button', { name: 'Criar conta' }).click()
  await fillPassword(page, 'nova@exemplo.com')
  await page.getByRole('button', { name: 'Criar conta' }).click()
  await page.getByLabel('Seu nome no mural').fill('Clara')
  await fillBirth(page, '5', '10', '2000')
  await page.getByRole('button', { name: 'Ler as regras' }).click()
  await expect(page.getByRole('heading', { name: 'Regras e privacidade' })).toBeFocused()
  await page.locator('.account-reading').getByRole('button', { name: 'Voltar' }).click()
  await expect(page.getByLabel('Seu nome no mural')).toHaveValue('Clara')
  await acceptAll(page)
  await page.getByRole('button', { name: 'Pronto' }).click()
  await expect(page.getByRole('heading', { name: 'O que trouxe você aqui?' })).toBeVisible()
})
