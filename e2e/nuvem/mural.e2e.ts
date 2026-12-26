import { expect, test, type Page } from '@playwright/test'
import { enter, goBack, kept, openMenu } from '../app'
import { openAccount } from './conta'

interface Person {
  readonly id: string
  readonly nome: string
  readonly modera?: boolean
}

const FRANCISCO: Person = { id: 'francisco', nome: 'Francisco' }
const MARINA: Person = { id: 'exemplo-marina', nome: 'Marina' }
const MODERATOR: Person = { id: 'teresa', nome: 'Teresa', modera: true }
const RULES_KEY = 'mural-regras:1:'

async function openWall(page: Page): Promise<void> {
  await openMenu(page, 'Rezar junto')
  await page.getByRole('button', { name: 'Mural de orações' }).click()
  await expect(page.getByRole('heading', { name: 'Mural de orações', level: 1 })).toBeVisible()
}

async function enterWall(page: Page, { id, nome, modera = false }: Person): Promise<void> {
  const email = `${id}@exemplo.com`
  const perfil = { id, nome, criadoEm: '2026-12-01T12:00:00Z', modera, suspenso: false }
  const server = { contas: { [id]: { id, email, senha: 'segredo', perfil } }, dentro: { id, faltaEntrarDeNovo: false } }
  await page.addInitScript((entries) => entries.forEach(([key, value]) => localStorage.setItem(`simulada:${key}`, value)), Object.entries(server).map(([key, value]) => [key, JSON.stringify(value)]))
  await enter(page, { conta: { id, email, perfil } })
  await openWall(page)
  await expect(cards(page).first()).toBeVisible()
}

async function reopenWall(page: Page): Promise<void> {
  await page.reload()
  await openWall(page)
}

const cards = (page: Page) => page.locator('.wall-intention:visible')
const card = (page: Page, text: string) => cards(page).filter({ hasText: text })
const sheet = (page: Page) => page.locator('dialog[open]')
const notice = (page: Page) => page.locator('.wall-notice p:visible')

async function openOptions(page: Page, text: string): Promise<void> {
  await card(page, text).getByRole('button', { name: 'Mais opções deste pedido' }).click()
}

async function startAsking(page: Page): Promise<void> {
  await page.getByRole('button', { name: 'Pedir oração', exact: true }).click()
  await sheet(page).getByRole('button', { name: 'Combinado' }).click()
}

async function ask(page: Page, text: string): Promise<void> {
  await page.getByLabel('Pelo que você quer que rezem?').fill(text)
  await page.getByRole('button', { name: 'Colocar no mural' }).click()
}

test('quem não tem conta vê o convite, e não os pedidos', async ({ page }) => {
  await enter(page)
  await openWall(page)
  await expect(page.getByRole('heading', { name: 'Um lugar para pedir oração' })).toBeVisible()
  await expect(cards(page)).toHaveCount(0)
  await page.getByRole('button', { name: 'Entrar ou criar conta' }).click()
  await expect(page.getByRole('heading', { name: 'Mural de orações' })).toBeHidden()
})

test('rezar traz uma oração curta, e a marca fica', async ({ page }) => {
  await enterWall(page, FRANCISCO)
  const request = card(page, 'preciso de um emprego')
  await expect(request.getByText('Já estão rezando por isto')).toBeVisible()
  await request.getByRole('button', { name: 'Rezei por você' }).click()
  await expect(request.getByRole('button', { name: /Você rezou/ })).toBeVisible()
  await expect(request.locator('.wall-moment')).toHaveText(/rogai|escutai|confio/)
  await expect.poll(() => page.evaluate(() => localStorage.getItem('simulada:mural'))).toContain('"tipo":"rezei"')

  await reopenWall(page)
  await expect(card(page, 'preciso de um emprego').getByRole('button', { name: /Você rezou/ })).toBeVisible()
})

test('o coração vem primeiro, depois as mãos, e os três pontos no canto direito', async ({ page }) => {
  await enterWall(page, FRANCISCO)
  const labels = await cards(page).first().getByRole('button').evaluateAll((buttons) => buttons.slice(0, 3).map((button) => button.getAttribute('aria-label') ?? button.textContent))
  expect(labels).toEqual(['Mandar um coração', 'Rezei por você', 'Mais opções deste pedido'])
  const boxes = await cards(page).first().getByRole('button').evaluateAll((buttons) => buttons.map((button) => button.getBoundingClientRect()).map(({ width, height, right }) => ({ width, height, right })))
  for (const { width, height } of boxes) expect(Math.min(width, height)).toBeGreaterThanOrEqual(48)
  expect(boxes[2].right).toBeGreaterThan(boxes[1].right + 60)
  const heart = cards(page).first().getByRole('button', { name: 'Mandar um coração' })
  await heart.click()
  await expect(heart).toHaveAttribute('aria-pressed', 'true')
})

test('os números só aparecem para quem pediu', async ({ page }) => {
  await enterWall(page, MARINA)
  const mine = card(page, 'preciso de um emprego')
  await expect(mine).toContainText('12 pessoas rezaram por você e 4 corações')
  await expect(mine).toContainText('Some em 30 dias')
  await expect(mine).toContainText('Ler 2 comentários')
  await expect(mine.getByRole('button', { name: 'Rezei por você' })).toHaveCount(0)
  const others = await cards(page).filter({ hasNotText: 'Seu pedido' }).allInnerTexts()
  expect(others.join(' ').replace(/Há \d+ dias/g, '')).not.toMatch(/\d/)
})

test('no primeiro pedido vêm as regras, e o pedido entra no alto do mural', async ({ page }) => {
  await enterWall(page, FRANCISCO)
  await startAsking(page)
  await expect(page.getByLabel('Pelo que você quer que rezem?')).toBeFocused()
  await page.getByRole('switch', { name: /Pedir sem o meu nome/ }).click()
  await ask(page, 'Rezem pela minha prova de matemática.')
  await expect(notice(page)).toHaveText('O seu pedido está no mural.')
  await expect(cards(page).first()).toContainText('Rezem pela minha prova de matemática.')
  await expect(cards(page).first()).toContainText('Seu pedido, sem nome')
  expect(await kept(page, 'preferencias')).toContain(`${RULES_KEY}${FRANCISCO.id}`)

  await page.getByRole('button', { name: 'Pedir oração', exact: true }).click()
  await expect(sheet(page)).toHaveCount(0)
  await expect(page.getByLabel('Pelo que você quer que rezem?')).toHaveValue('')
  await page.getByRole('button', { name: 'Meus pedidos' }).click()
  await expect(cards(page)).toHaveCount(1)
})

test('sem internet o texto do pedido não se perde', async ({ page, context }) => {
  await enterWall(page, FRANCISCO)
  await startAsking(page)
  await context.setOffline(true)
  await ask(page, 'Rezem pelo meu primo.')
  await expect(page.getByRole('alert')).toContainText('O seu texto continua aqui')
  await expect(page.getByLabel('Pelo que você quer que rezem?')).toHaveValue('Rezem pelo meu primo.')
  await page.getByRole('button', { name: 'Agora não' }).click()
  await context.setOffline(false)
  await page.getByRole('button', { name: 'Continuar o seu pedido' }).click()
  await page.getByRole('button', { name: 'Colocar no mural' }).click()
  await expect(cards(page).first()).toContainText('Rezem pelo meu primo.')
})

test('sem internet a reação volta atrás e o app diz por quê', async ({ page, context }) => {
  await enterWall(page, FRANCISCO)
  await context.setOffline(true)
  const request = cards(page).first()
  await request.getByRole('button', { name: 'Rezei por você' }).click()
  await expect(notice(page)).toContainText('A oração vale do mesmo jeito')
  await expect(request.getByRole('button', { name: 'Rezei por você' })).toBeVisible()
  await page.getByRole('button', { name: 'Meus pedidos' }).click()
  await expect(page.getByRole('heading', { name: 'O mural não abriu' })).toBeVisible()
  await page.getByRole('button', { name: 'Todos', exact: true }).click()
  await expect(page.getByText('Estes pedidos são de quando o mural abriu.')).toBeVisible()
  await expect(request).toBeVisible()
})

test('um pedido de socorro mostra ajuda antes, sem impedir', async ({ page }) => {
  await enterWall(page, FRANCISCO)
  await startAsking(page)
  await ask(page, 'Rezem por mim, não aguento mais.')
  await expect(sheet(page).getByRole('link', { name: /Ligar 188/ })).toBeVisible()
  await expect(card(page, 'não aguento mais')).toHaveCount(0)
  await sheet(page).getByRole('button', { name: 'Colocar no mural também' }).click()
  await expect(cards(page).first()).toContainText('não aguento mais')
})

test('o menu fecha com Esc e devolve o foco aos três pontos', async ({ page }) => {
  await enterWall(page, FRANCISCO)
  await openOptions(page, 'preciso de um emprego')
  await expect(sheet(page).getByRole('heading', { name: 'Pedido de Marina' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(sheet(page)).toHaveCount(0)
  await expect(card(page, 'preciso de um emprego').getByRole('button', { name: 'Mais opções deste pedido' })).toBeFocused()
})

test('denunciar pede um motivo e tira o pedido da vista', async ({ page }) => {
  await enterWall(page, FRANCISCO)
  await openOptions(page, 'minha avó')
  await sheet(page).getByRole('button', { name: 'Denunciar' }).click()
  await sheet(page).getByRole('button', { name: 'Denunciar' }).click()
  await expect(sheet(page).getByRole('alert')).toHaveText('Escolha um motivo.')
  await sheet(page).getByLabel('Pede dinheiro ou parece golpe').check()
  await sheet(page).getByRole('button', { name: 'Denunciar' }).click()
  await expect(sheet(page).getByRole('heading', { name: 'Denúncia enviada' })).toBeVisible()
  await sheet(page).getByRole('button', { name: 'Entendi' }).click()
  await expect(cards(page).first()).toBeVisible()
  await expect(card(page, 'minha avó')).toHaveCount(0)
})

test('bloquear alguém tira os pedidos dela, e dá para desfazer', async ({ page }) => {
  await enterWall(page, FRANCISCO)
  await openOptions(page, 'minha avó')
  await sheet(page).getByRole('button', { name: 'Bloquear Pedro' }).click()
  await sheet(page).getByRole('button', { name: 'Bloquear', exact: true }).click()
  await expect(card(page, 'minha avó')).toHaveCount(0)
  await page.getByRole('button', { name: 'Meus pedidos' }).click()
  await expect(page.getByRole('heading', { name: 'Nenhum pedido seu agora' })).toBeVisible()
  await page.getByRole('button', { name: 'Bloqueados e escondidos' }).click()
  await sheet(page).getByRole('button', { name: 'Desbloquear Pedro' }).click()
  await expect(sheet(page)).toContainText('Você não bloqueou ninguém nem escondeu pedidos.')
  await sheet(page).getByRole('button', { name: 'Fechar' }).click()
  await page.getByRole('button', { name: 'Todos', exact: true }).click()
  await expect(card(page, 'minha avó')).toBeVisible()
})

test('um pedido sem nome só se esconde, porque bloquear entregaria quem pediu', async ({ page }) => {
  await enterWall(page, FRANCISCO)
  await openOptions(page, 'Meus pais estão brigando')
  await expect(sheet(page).getByRole('button', { name: /Bloquear/ })).toHaveCount(0)
  await sheet(page).getByRole('button', { name: 'Esconder este pedido' }).click()
  await sheet(page).getByRole('button', { name: 'Esconder', exact: true }).click()
  await expect(notice(page)).toHaveText('Este pedido não aparece mais para você.')
  await expect(card(page, 'Meus pais estão brigando')).toHaveCount(0)
  await page.getByRole('button', { name: 'Meus pedidos' }).click()
  await page.getByRole('button', { name: 'Bloqueados e escondidos' }).click()
  await sheet(page).getByRole('button', { name: 'Mostrar de novo um pedido sem nome' }).click()
  await sheet(page).getByRole('button', { name: 'Fechar' }).click()
  await page.getByRole('button', { name: 'Todos', exact: true }).click()
  await expect(card(page, 'Meus pais estão brigando')).toBeVisible()
})

test('conta suspensa lê e reza, mas não escreve', async ({ page }) => {
  await enterWall(page, FRANCISCO)
  await cards(page).first().getByRole('button', { name: 'Mandar um coração' }).click()
  await expect.poll(() => page.evaluate(() => localStorage.getItem('simulada:mural'))).toContain('"tipo":"coracao"')
  await page.evaluate((id) => {
    const wall = JSON.parse(localStorage.getItem('simulada:mural') ?? '{}')
    const account = JSON.parse(localStorage.getItem('missario:conta') ?? '{}')
    localStorage.setItem('simulada:mural', JSON.stringify({ ...wall, suspensos: [id] }))
    localStorage.setItem('missario:conta', JSON.stringify({ ...account, perfil: { ...account.perfil, suspenso: true } }))
  }, FRANCISCO.id)
  await reopenWall(page)
  await expect(page.getByText('A sua conta não pode escrever no mural por enquanto.')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Pedir oração', exact: true })).toHaveCount(0)
  await cards(page).first().getByRole('button', { name: 'Rezei por você' }).click()
  await expect(cards(page).first().getByRole('button', { name: /Você rezou/ })).toBeVisible()
  await cards(page).first().getByRole('button', { name: 'Ler os comentários' }).click()
  await expect(page.locator('.wall-comment:visible')).toHaveCount(2)
  await expect(page.getByRole('textbox')).toHaveCount(0)
})

test('comentar pelos três pontos, com uma frase pronta, e apagar depois', async ({ page }) => {
  await enterWall(page, FRANCISCO)
  await openOptions(page, 'Meus pais estão brigando')
  await sheet(page).getByRole('button', { name: 'Adicionar um comentário' }).click()
  await expect(page.getByLabel('Ou escreva do seu jeito')).toBeFocused()
  await page.getByRole('button', { name: 'Vou lembrar de você na Missa.' }).click()
  await page.getByRole('button', { name: 'Enviar' }).click()
  const comment = page.locator('.wall-comment:visible')
  await expect(comment).toHaveCount(1)
  await expect(comment).toContainText('Vou lembrar de você na Missa.')
  await expect(page.getByLabel('Ou escreva do seu jeito')).toHaveValue('')

  await goBack(page)
  await expect(card(page, 'Meus pais estão brigando').getByRole('button', { name: 'Ler os comentários' })).toBeVisible()
  await card(page, 'Meus pais estão brigando').getByRole('button', { name: 'Ler os comentários' }).click()
  await comment.getByRole('button', { name: 'Mais opções deste comentário' }).click()
  await sheet(page).getByRole('button', { name: 'Apagar' }).click()
  await sheet(page).getByRole('button', { name: 'Apagar' }).click()
  await expect(comment).toHaveCount(0)
})

test('quem apaga o próprio pedido na página dele volta ao mural', async ({ page }) => {
  await enterWall(page, MARINA)
  await card(page, 'preciso de um emprego').getByRole('button', { name: 'Ler 2 comentários' }).click()
  await expect(page.locator('.wall-comment:visible')).toHaveCount(2)
  await openOptions(page, 'preciso de um emprego')
  await sheet(page).getByRole('button', { name: 'Apagar' }).click()
  await sheet(page).getByRole('button', { name: 'Apagar' }).click()
  await expect(page.getByRole('heading', { name: 'Mural de orações', level: 1 })).toBeVisible()
  await expect(notice(page)).toHaveText('O pedido saiu do mural.')
  await expect(card(page, 'preciso de um emprego')).toHaveCount(0)
})

test('a lista cresce só quando a pessoa pede, e voltar de um pedido não perde o lugar', async ({ page }) => {
  await enterWall(page, FRANCISCO)
  await expect(cards(page)).toHaveCount(20)
  await page.getByRole('button', { name: 'Ver mais pedidos' }).click()
  await expect(cards(page)).toHaveCount(23)
  await expect(page.getByRole('button', { name: 'Ver mais pedidos' })).toHaveCount(0)
  await openOptions(page, 'Pela paz na minha rua')
  await sheet(page).getByRole('button', { name: 'Adicionar um comentário' }).click()
  await expect(page.getByRole('heading', { name: 'Pedido de oração' })).toBeVisible()
  await goBack(page)
  await expect(cards(page)).toHaveCount(23)
  await expect(card(page, 'Pela paz na minha rua')).toBeInViewport()
})

test('um pedido do mural vai para "Rezar por alguém"', async ({ page }) => {
  await enterWall(page, FRANCISCO)
  await openOptions(page, 'primeira comunhão')
  await sheet(page).getByRole('button', { name: /Rezar por alguém/ }).click()
  await expect(notice(page)).toContainText('Beatriz está em "Rezar por alguém"')
  await expect.poll(() => kept(page, 'pessoas')).toContain('Beatriz')
})

test('quem modera lê as denúncias, mantém e tira do mural', async ({ page }) => {
  await enterWall(page, MODERATOR)
  await page.getByRole('button', { name: 'Denúncias' }).click()
  const cases = page.locator('.wall-case:visible')
  await expect(cases).toHaveCount(2)
  await expect(cases.first()).toContainText('2 denúncias: expõe a vida de alguém, outro motivo')
  await cases.first().getByRole('button', { name: 'Tirar', exact: true }).click()
  await sheet(page).getByRole('button', { name: 'Tirar' }).click()
  await expect(cases).toHaveCount(1)
  await cases.first().getByRole('button', { name: 'Manter' }).click()
  await expect(page.getByRole('heading', { name: 'Nada para ler agora' })).toBeVisible()
  await goBack(page)
  await expect(card(page, 'contra o vício')).toHaveCount(0)
})

const CHECK_MS = 2000

async function holdAccountCheck(page: Page): Promise<void> {
  await page.addInitScript((delay) => {
    const waiting: (() => void)[] = []
    const start = window.setTimeout.bind(window)
    const held = (run: () => void, ms?: number) => (ms === delay ? waiting.push(run) : start(run, ms))
    Object.assign(window, { setTimeout: held, checkAccount: () => waiting.forEach((run) => run()) })
  }, CHECK_MS)
}

async function expireAccount(page: Page): Promise<void> {
  await page.evaluate(() => {
    localStorage.setItem('simulada:dentro', 'null')
    ;(window as unknown as { checkAccount: () => void }).checkAccount()
  })
}

async function enterAgain(page: Page, { id }: Person): Promise<void> {
  await page.getByRole('button', { name: 'Usar e-mail e senha' }).click()
  await page.getByLabel('E-mail', { exact: true }).fill(`${id}@exemplo.com`)
  await page.getByLabel('Senha', { exact: true }).fill('segredo')
  await page.getByRole('button', { name: 'Entrar', exact: true }).click()
  await expect(page.getByRole('heading', { name: 'Sua conta' })).toBeVisible()
}

const requestField = (page: Page) => page.getByLabel('Pelo que você quer que rezem?')
const commentField = (page: Page) => page.getByLabel('Ou escreva do seu jeito')

test('sair do mural pelo voltar não perde o texto nem a escolha de não dizer o nome', async ({ page }) => {
  await enterWall(page, FRANCISCO)
  await startAsking(page)
  await requestField(page).fill('Rezem pelo meu irmão.')
  await page.getByRole('switch', { name: /Pedir sem o meu nome/ }).click()
  await goBack(page)
  await page.getByRole('button', { name: 'Mural de orações' }).click()
  await page.getByRole('button', { name: 'Continuar o seu pedido' }).click()
  await expect(requestField(page)).toHaveValue('Rezem pelo meu irmão.')
  await expect(page.getByRole('switch', { name: /Pedir sem o meu nome/ })).toBeChecked()
})

test('se a conta deixa de valer, o texto espera a pessoa entrar de novo', async ({ page }) => {
  await holdAccountCheck(page)
  await enterWall(page, FRANCISCO)
  await startAsking(page)
  await requestField(page).fill('Rezem pelo meu irmão.')
  await expireAccount(page)
  await expect(page.getByText('O seu texto não se perdeu.')).toBeVisible()
  await page.getByRole('button', { name: 'Entrar ou criar conta' }).click()
  await enterAgain(page, FRANCISCO)
  await goBack(page)
  await page.getByRole('button', { name: 'Continuar o seu pedido' }).click()
  await expect(requestField(page)).toHaveValue('Rezem pelo meu irmão.')
})

test('quem sai da conta não deixa texto para trás', async ({ page }) => {
  await enterWall(page, FRANCISCO)
  await startAsking(page)
  await requestField(page).fill('Rezem pelo meu irmão.')
  await goBack(page)
  await goBack(page)
  await openAccount(page)
  await page.getByRole('button', { name: 'Sair da conta' }).click()
  await enterAgain(page, FRANCISCO)
  await goBack(page)
  await goBack(page)
  await openWall(page)
  await expect(page.getByRole('button', { name: 'Pedir oração', exact: true })).toBeVisible()
})

test('fechar o campo durante o envio não esconde a falha', async ({ page, context }) => {
  await enterWall(page, FRANCISCO)
  await startAsking(page)
  await requestField(page).fill('Rezem pelo meu irmão.')
  await context.setOffline(true)
  await page.evaluate(() => {
    const press = (name: string) => [...document.querySelectorAll('button')].find(({ textContent }) => textContent === name)?.click()
    press('Colocar no mural')
    press('Agora não')
  })
  await expect(requestField(page)).toHaveCount(0)
  await expect(page.getByRole('alert').filter({ hasText: 'O seu texto continua aqui' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Continuar o seu pedido' })).toBeFocused()
})

test('publicado, o campo fecha e o foco fica no botão de pedir', async ({ page }) => {
  await enterWall(page, FRANCISCO)
  await startAsking(page)
  await ask(page, 'Rezem pelo meu irmão.')
  await expect(notice(page)).toHaveText('O seu pedido está no mural.')
  await expect(page.getByRole('button', { name: 'Pedir oração', exact: true })).toBeFocused()
})

async function answerWithOldWall(page: Page): Promise<void> {
  await page.evaluate(() => {
    const { getItem, setItem } = Storage.prototype
    const before = localStorage.getItem('simulada:mural')
    Storage.prototype.setItem = function (key, value) {
      setItem.call(this, key, value)
      if (key !== 'simulada:mural') return
      Storage.prototype.getItem = function (asked) {
        return asked === key ? before : getItem.call(this, asked)
      }
    }
  })
}

test('publicar enquanto a lista recarrega não some com o pedido', async ({ page }) => {
  await enterWall(page, FRANCISCO)
  await startAsking(page)
  await requestField(page).fill('Rezem pelo meu irmão.')
  await page.getByRole('button', { name: 'Meus pedidos' }).click()
  await expect(page.getByRole('heading', { name: 'Nenhum pedido seu agora' })).toBeVisible()
  await answerWithOldWall(page)
  await page.evaluate(() => {
    const press = (name: string) => [...document.querySelectorAll('button')].find((button) => button.textContent === name && button.checkVisibility())?.click()
    press('Colocar no mural')
    press('Todos')
  })
  await expect(notice(page)).toHaveText('O seu pedido está no mural.')
  await page.waitForTimeout(400)
  await expect(cards(page).first()).toContainText('Rezem pelo meu irmão.')
})

test('"Ver mais" durante o recarregamento espera a lista nova, sem pular pedidos', async ({ page }) => {
  await enterWall(page, FRANCISCO)
  await cards(page).first().getByRole('button', { name: 'Mandar um coração' }).click()
  await expect.poll(() => page.evaluate(() => localStorage.getItem('simulada:mural'))).toContain('"tipo":"coracao"')
  await page.getByRole('button', { name: 'Meus pedidos' }).click()
  await expect(page.getByRole('heading', { name: 'Nenhum pedido seu agora' })).toBeVisible()
  await page.evaluate(async () => {
    const wall = JSON.parse(localStorage.getItem('simulada:mural') ?? '{}')
    const added = { ...wall.pedidos[0], id: 'recente', texto: 'Rezem pela minha tia.', autor: { id: 'rosa', nome: 'Rosa' } }
    localStorage.setItem('simulada:mural', JSON.stringify({ ...wall, pedidos: [added, ...wall.pedidos] }))
    const press = (name: string) => [...document.querySelectorAll('button')].find((button) => button.textContent === name && button.checkVisibility())?.click()
    press('Todos')
    await new Promise((resolve) => requestAnimationFrame(resolve))
    press('Ver mais pedidos')
  })
  await expect(cards(page)).toHaveCount(24)
  await expect(cards(page).first()).toContainText('Rezem pela minha tia.')
})

test('sem internet, tocar e desfazer não avisa de nada', async ({ page, context }) => {
  await enterWall(page, FRANCISCO)
  await context.setOffline(true)
  await page.evaluate(async () => {
    const pray = () => document.querySelector<HTMLButtonElement>('.wall-pray')?.click()
    pray()
    await new Promise((resolve) => requestAnimationFrame(resolve))
    pray()
  })
  await page.waitForTimeout(500)
  await expect(notice(page)).toHaveCount(0)
  await expect(cards(page).first().getByRole('button', { name: 'Rezei por você' })).toBeVisible()
})

test('tentar de novo carregar os comentários não apaga o que se escreveu', async ({ page, context }) => {
  await enterWall(page, FRANCISCO)
  await context.setOffline(true)
  await cards(page).first().getByRole('button', { name: 'Ler os comentários' }).click()
  const retry = page.getByRole('button', { name: 'Tentar de novo' })
  await expect(retry).toBeVisible()
  await commentField(page).fill('Estou com você.')
  await commentField(page).evaluate((field) => (field.dataset.mesmo = 'sim'))
  await retry.click()
  await expect(retry).toBeVisible()
  await expect(commentField(page)).toHaveAttribute('data-mesmo', 'sim')
  await context.setOffline(false)
  await retry.click()
  await expect(page.locator('.wall-comment:visible')).toHaveCount(2)
  await expect(commentField(page)).toHaveValue('Estou com você.')

  await goBack(page)
  await cards(page).nth(1).getByRole('button', { name: 'Ler os comentários' }).click()
  await expect(commentField(page)).toHaveValue('')
})

test('voltar ao mural com o campo aberto não puxa o foco para ele', async ({ page }) => {
  await enterWall(page, FRANCISCO)
  await startAsking(page)
  await requestField(page).evaluate((field) => field.addEventListener('focus', () => (document.body.dataset.puxou = 'sim')))
  await cards(page).first().getByRole('button', { name: 'Ler os comentários' }).click()
  await expect(page.locator('.wall-comment:visible')).toHaveCount(2)
  await goBack(page)
  await expect(requestField(page)).toBeVisible()
  await expect(cards(page).first().getByRole('button', { name: 'Ler os comentários' })).toBeFocused()
  expect(await page.evaluate(() => document.body.dataset.puxou)).toBeUndefined()
})

test('quando um item sai da lista, o foco vai ao vizinho ou ao título', async ({ page }) => {
  await enterWall(page, FRANCISCO)
  const second = await cards(page).nth(1).getByRole('heading').innerText()
  await cards(page).first().getByRole('button', { name: 'Mais opções deste pedido' }).click()
  await sheet(page).getByRole('button', { name: /Bloquear/ }).click()
  await sheet(page).getByRole('button', { name: 'Bloquear', exact: true }).click()
  await expect(cards(page).first().getByRole('heading', { name: second })).toBeFocused()

  await cards(page).first().getByRole('button', { name: 'Mais opções deste pedido' }).click()
  await sheet(page).getByRole('button', { name: 'Denunciar' }).click()
  await sheet(page).getByLabel('Outro motivo').check()
  await sheet(page).getByRole('button', { name: 'Denunciar' }).click()
  await sheet(page).getByRole('button', { name: 'Entendi' }).click()
  await expect(cards(page).first().getByRole('heading')).toBeFocused()

  await cards(page).first().getByRole('button', { name: 'Mais opções deste pedido' }).click()
  await sheet(page).getByRole('button', { name: 'Adicionar um comentário' }).click()
  await commentField(page).fill('Estou com você.')
  await page.getByRole('button', { name: 'Enviar' }).click()
  await expect(page.locator('.wall-comment:visible')).toHaveCount(1)
  await page.getByRole('button', { name: 'Mais opções deste comentário' }).click()
  await sheet(page).getByRole('button', { name: 'Apagar' }).click()
  await sheet(page).getByRole('button', { name: 'Apagar' }).click()
  await expect(page.getByRole('heading', { name: 'Comentários' })).toBeFocused()
})

test('apagado o único pedido, o foco vai ao título do mural', async ({ page }) => {
  await enterWall(page, MARINA)
  await page.getByRole('button', { name: 'Meus pedidos' }).click()
  await expect(cards(page)).toHaveCount(1)
  await openOptions(page, 'preciso de um emprego')
  await sheet(page).getByRole('button', { name: 'Apagar' }).click()
  await sheet(page).getByRole('button', { name: 'Apagar' }).click()
  await expect(page.getByRole('heading', { name: 'Mural de orações', level: 1 })).toBeFocused()
})

test('com a letra enorme nada sai da tela', async ({ page }) => {
  await enterWall(page, FRANCISCO)
  await page.evaluate(() => {
    document.documentElement.dataset.texto = 'enorme'
    document.documentElement.style.fontSize = '32px'
  })
  const overflow = () => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  expect(await overflow()).toBeLessThanOrEqual(0)
  await openOptions(page, 'preciso de um emprego')
  expect(await sheet(page).evaluate((element) => element.scrollWidth - element.clientWidth)).toBeLessThanOrEqual(0)
  await sheet(page).getByRole('button', { name: 'Adicionar um comentário' }).click()
  await expect(page.getByLabel('Ou escreva do seu jeito')).toBeVisible()
  expect(await overflow()).toBeLessThanOrEqual(0)
})
