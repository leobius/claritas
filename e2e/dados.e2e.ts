import { expect, test } from '@playwright/test'
import { enter, goBack, kept, openMenu, TODAY } from './app'

const NOTE = { [TODAY]: { date: TODAY, antes: 'nota antiga', durante: '', depois: '', updatedAt: '2027-01-02T10:00:00Z' } }

test('as graças guardadas no especial continuam no caderno que já estava aberto', async ({ page }) => {
  await enter(page, { caderno: NOTE })
  await openMenu(page, 'Caderno da Santa Missa')
  await expect(page.locator('.note-field textarea').first()).toHaveValue('nota antiga')
  await openMenu(page, 'Natal')
  const grace = page.locator('.grace-field input').first()
  for (const part of await page.locator('.page:visible .segmented button').all()) {
    if (await grace.isVisible()) break
    await part.click()
  }
  await grace.fill('minha avó sarou')
  await page.getByRole('button', { name: 'Guardar no meu caderno' }).click()
  await expect(page.getByText('Guardado no caderno do dia')).toBeVisible()
  await goBack(page)
  await expect(page.locator('.note-field textarea').nth(2)).toHaveValue(/minha avó sarou/)
  await page.locator('.note-field textarea').first().fill('nota nova')
  await expect.poll(() => kept(page, 'caderno')).toContain('nota nova')
  expect(await kept(page, 'caderno')).toContain('minha avó sarou')
})

test('o aviso do dia, depois de fechado, pode ser visto de novo no especial', async ({ page }) => {
  await enter(page)
  await openMenu(page, 'Natal')
  await expect(page.locator('dialog[open]')).toHaveCount(0)
  await page.getByRole('button', { name: 'Ver de novo o aviso de hoje' }).click()
  const notice = page.locator('dialog.special-popup[open]')
  await expect(notice.getByRole('heading', { name: 'O seu ano em três graças' })).toBeVisible()
  await notice.getByRole('button', { name: 'Fechar o ano com Deus' }).click()
  await expect(notice).toHaveCount(0)
  await expect(page.locator('.page:visible .segmented button[aria-pressed="true"]')).toHaveText('Ano novo')
})

test('quando não dá para guardar, o app diz', async ({ page }) => {
  await enter(page)
  await page.evaluate(() => {
    Storage.prototype.setItem = () => {
      throw new DOMException('cheio', 'QuotaExceededError')
    }
  })
  await openMenu(page, 'Rezar por alguém')
  await page.locator('form input').first().fill('Ana')
  await page.locator('form button[type=submit]').click()
  await expect(page.getByText('Não foi possível guardar. Libere espaço no celular')).toBeVisible()
})

test('caderno que não abre fica guardado à parte, e a pessoa é avisada', async ({ page }) => {
  const broken = '{"2026-12-20":{"antes":"um ano inteiro'
  await enter(page, { caderno: broken })
  await expect(page.getByText('Uma parte do que estava guardado não abriu')).toBeVisible()
  await page.getByRole('button', { name: 'Entendi' }).click()
  await openMenu(page, 'Caderno da Santa Missa')
  await page.locator('.note-field textarea').first().fill('oi')
  await expect.poll(() => kept(page, 'caderno')).toContain('oi')
  expect(JSON.parse(await kept(page, 'danificado'))).toEqual({ caderno: broken })
  await page.reload()
  await expect(page.locator('.tab-bar')).toBeVisible()
  await expect(page.getByText('Uma parte do que estava guardado não abriu')).toBeHidden()
})
