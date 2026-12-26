import { describe, expect, it, vi } from 'vitest'
import { CloudError } from '../cloud/errors'
import { accountKey, createDraftStore, EMPTY_DRAFT, NEW_INTENTION } from './drafts'

const ANA = 'ana@exemplo.com'
const BIA = 'bia@exemplo.com'

function storeWith(texto: string, semNome = false) {
  const store = createDraftStore()
  store.write(ANA, NEW_INTENTION, { texto, semNome })
  return store
}

describe('rascunhos do mural', () => {
  it('guarda um texto por pedido', () => {
    const store = storeWith('Rezem por mim')
    store.write(ANA, 'pedido-1', { texto: 'Força' })
    expect(store.read(ANA, NEW_INTENTION).texto).toBe('Rezem por mim')
    expect(store.read(ANA, 'pedido-1').texto).toBe('Força')
  })

  it('outra conta não vê o texto, e escrever nela apaga o da anterior', () => {
    const store = storeWith('Rezem por mim')
    expect(store.read(BIA, NEW_INTENTION)).toBe(EMPTY_DRAFT)
    expect(store.hasText(BIA)).toBe(false)
    store.write(BIA, 'pedido-1', { texto: 'Força' })
    expect(store.read(ANA, NEW_INTENTION)).toBe(EMPTY_DRAFT)
  })

  it('sair da conta apaga tudo', () => {
    const store = storeWith('Rezem por mim')
    store.forget()
    expect(store.hasText('')).toBe(false)
    expect(store.read(ANA, NEW_INTENTION)).toBe(EMPTY_DRAFT)
  })

  it('enviado, o rascunho some', async () => {
    const store = storeWith('Rezem por mim')
    expect(await store.send(ANA, NEW_INTENTION, 'publicar', async () => 'pedido')).toBe('pedido')
    expect(store.read(ANA, NEW_INTENTION)).toBe(EMPTY_DRAFT)
  })

  it('se falhar, ficam o texto, a escolha de não dizer o nome e o motivo', async () => {
    const store = storeWith('Rezem por mim', true)
    expect(await store.send(ANA, NEW_INTENTION, 'publicar', () => Promise.reject(new CloudError('sem-rede')))).toBeNull()
    expect(store.read(ANA, NEW_INTENTION)).toMatchObject({ texto: 'Rezem por mim', semNome: true, isSending: false })
    expect(store.read(ANA, NEW_INTENTION).failure).toContain('O seu texto continua aqui')
  })

  it.each(['sem-conta', 'sem-perfil', 'email-nao-confirmado'] as const)('com %s o texto espera a pessoa voltar, sem frase de falha velha', async (code) => {
    const store = storeWith('Rezem por mim', true)
    await store.send(ANA, NEW_INTENTION, 'publicar', () => Promise.reject(new CloudError(code)))
    expect(store.read(ANA, NEW_INTENTION)).toEqual({ texto: 'Rezem por mim', semNome: true, isSending: false, failure: '' })
    expect(store.hasText('')).toBe(true)
  })

  it('durante o envio o texto não muda e não vai duas vezes', async () => {
    const store = storeWith('Rezem por mim')
    const work = vi.fn(async () => 'pedido')
    const first = store.send(ANA, NEW_INTENTION, 'publicar', work)
    store.write(ANA, NEW_INTENTION, { texto: 'Outra coisa', semNome: true })
    expect(store.read(ANA, NEW_INTENTION)).toMatchObject({ texto: 'Rezem por mim', semNome: false, isSending: true })
    expect(await store.send(ANA, NEW_INTENTION, 'publicar', work)).toBeNull()
    expect(await first).toBe('pedido')
    expect(work).toHaveBeenCalledTimes(1)
  })

  it('a resposta que chega depois de sair da conta não mexe no rascunho novo', async () => {
    const store = storeWith('Rezem por mim')
    let fail: (error: Error) => void = () => undefined
    const late = store.send(ANA, NEW_INTENTION, 'publicar', () => new Promise((_, reject) => (fail = reject)))
    store.forget()
    store.write(ANA, NEW_INTENTION, { texto: 'Texto novo' })
    fail(new CloudError('sem-rede'))
    expect(await late).toBeNull()
    expect(store.read(ANA, NEW_INTENTION)).toEqual({ ...EMPTY_DRAFT, texto: 'Texto novo' })
  })

  it('a conta é o e-mail do login, que não muda quando o perfil é refeito', () => {
    const profile = { id: 'p1', nome: 'Ana', criadoEm: '', modera: false, suspenso: false }
    expect(accountKey({ email: ANA, profile })).toBe(accountKey({ email: ANA, profile: { ...profile, id: 'p2' } }))
    expect(accountKey({ email: null, profile })).toBe('p1')
    expect(accountKey({ email: null, profile: null })).toBe('')
  })
})
