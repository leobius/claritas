import { beforeEach, describe, expect, it } from 'vitest'
import { memoryStore } from '../storage/store'
import type { Backend } from './backend'
import { PAGE_SIZE, TERMS_VERSION } from './contract'
import { simulatedBackend } from './simulatedBackend'
import { simulatedStore } from './simulatedStore'

const PROFILE = { nome: 'Teresa', nascimento: '2000-01-01', termos: TERMS_VERSION, autorizaFe: true } as const

describe('nuvem simulada', () => {
  let cloud: Backend
  const enter = async (email: string, nome = 'Teresa') => {
    await cloud.auth.createWithPassword(email, 'segredo-bom')
    await cloud.auth.sendConfirmation()
    return cloud.profile.saveProfile({ ...PROFILE, nome })
  }
  beforeEach(() => {
    cloud = simulatedBackend(simulatedStore(memoryStore()))
  })

  it('pede conta e perfil, como o servidor', async () => {
    await expect(cloud.wall.intentions({})).rejects.toMatchObject({ code: 'sem-conta' })
    await cloud.auth.enterWithGoogle()
    await expect(cloud.wall.intentions({})).rejects.toMatchObject({ code: 'sem-perfil' })
    await expect(cloud.profile.saveProfile({ ...PROFILE, nascimento: '2020-01-01' })).rejects.toMatchObject({ code: 'idade' })
    await expect(cloud.profile.saveProfile({ ...PROFILE, termos: 0 })).rejects.toMatchObject({ code: 'termos' })
  })

  it('só deixa escrever no mural depois de confirmar o e-mail, mas guarda a cópia', async () => {
    await cloud.auth.createWithPassword('teresa@exemplo.com', 'segredo-bom')
    await expect(cloud.profile.saveProfile({ ...PROFILE, autorizaFe: undefined })).rejects.toMatchObject({ code: 'termos' })
    await cloud.profile.saveProfile(PROFILE)
    await expect(cloud.wall.publish({ texto: 'Rezem pela minha prova.', semNome: false })).rejects.toMatchObject({ code: 'email-nao-confirmado' })
    await expect(cloud.copy.saveCopy({ base: 0, dados: '{}' })).resolves.toMatchObject({ versao: 1 })
    await cloud.auth.sendConfirmation()
    await expect(cloud.auth.refresh()).resolves.toMatchObject({ isEmailConfirmed: true })
    await expect(cloud.wall.publish({ texto: 'Rezem pela minha prova.', semNome: false })).resolves.toMatchObject({ minha: true })
  })

  it('mostra o mural em páginas, e o pedido novo vem primeiro', async () => {
    await enter('teresa@exemplo.com')
    const mine = await cloud.wall.publish({ texto: 'Rezem pela minha prova.', semNome: true })
    expect(mine).toMatchObject({ autor: null, minha: true, coracoes: 0 })
    const first = await cloud.wall.intentions({})
    expect(first.itens).toHaveLength(PAGE_SIZE)
    expect(first.itens[0].id).toBe(mine.id)
    const second = await cloud.wall.intentions({ before: first.proximo ?? '' })
    expect(second.proximo).toBeNull()
    expect(new Set([...first.itens, ...second.itens].map(({ id }) => id)).size).toBe(first.itens.length + second.itens.length)
    expect((await cloud.wall.intentions({ mine: true })).itens).toHaveLength(1)
  })

  it('conta cada reação uma vez e desfaz', async () => {
    await enter('teresa@exemplo.com')
    const [{ id, oracoes }] = (await cloud.wall.intentions({})).itens
    await cloud.wall.react(id, 'rezei', true)
    await expect(cloud.wall.react(id, 'rezei', true)).resolves.toMatchObject({ oracoes: oracoes + 1, minhas: ['rezei'] })
    await expect(cloud.wall.react(id, 'rezei', false)).resolves.toMatchObject({ oracoes, minhas: [] })
  })

  it('esconde o que a pessoa denunciou e tudo de quem ela bloqueou', async () => {
    await enter('teresa@exemplo.com')
    const [first, second] = (await cloud.wall.intentions({})).itens
    await cloud.wall.report({ alvo: 'intencao', id: first.id, razao: 'outro' })
    await cloud.wall.block({ alvo: 'intencao', id: second.id })
    const ids = (await cloud.wall.intentions({})).itens.map(({ id }) => id)
    expect(ids).not.toContain(first.id)
    expect(ids).not.toContain(second.id)
    const [blocked] = await cloud.wall.blocks()
    await cloud.wall.unblock(blocked.id)
    expect((await cloud.wall.intentions({})).itens.map(({ id }) => id)).toContain(second.id)
  })

  it('quem pediu sem nome continua sem nome ao comentar no próprio pedido', async () => {
    await enter('teresa@exemplo.com')
    const { id } = await cloud.wall.publish({ texto: 'Rezem pela minha prova.', semNome: true })
    await expect(cloud.wall.comment(id, 'Obrigada a todos.')).resolves.toMatchObject({ autor: null, meu: true })
    await enter('clara@exemplo.com', 'Clara')
    await cloud.wall.comment(id, 'Rezei agora.')
    expect((await cloud.wall.comments(id)).map(({ autor }) => autor?.nome ?? null)).toEqual([null, 'Clara'])
  })

  it('só quem modera vê as denúncias, e suspender impede de escrever', async () => {
    await enter('pessoa@exemplo.com', 'Pessoa')
    const { id } = await cloud.wall.publish({ texto: 'Mandem dinheiro para mim.', semNome: false })
    await expect(cloud.wall.reported()).rejects.toMatchObject({ code: 'sem-permissao' })
    await enter('modera@exemplo.com', 'Modera')
    await cloud.wall.report({ alvo: 'intencao', id, razao: 'golpe', motivo: 'Pede Pix.' })
    expect((await cloud.wall.reported()).find((item) => item.id === id)).toMatchObject({ razoes: ['golpe'], motivos: ['Pede Pix.'] })
    await cloud.wall.moderate({ alvo: 'intencao', id, decisao: 'suspender' })
    await cloud.auth.enterWithPassword('pessoa@exemplo.com', 'segredo-bom')
    await expect(cloud.wall.publish({ texto: 'De novo aqui.', semNome: false })).rejects.toMatchObject({ code: 'suspenso' })
    await expect(cloud.profile.readProfile()).resolves.toMatchObject({ suspenso: true })
  })

  it('apagar a conta leva a cópia e o que a pessoa escreveu', async () => {
    await enter('teresa@exemplo.com')
    await cloud.wall.publish({ texto: 'Rezem pela minha prova.', semNome: false })
    await cloud.copy.saveCopy({ base: 0, dados: '{}' })
    await expect(cloud.copy.saveCopy({ base: 0, dados: '{}' })).rejects.toMatchObject({ code: 'conflito' })
    await cloud.profile.deleteProfile()
    await cloud.auth.deleteUser()
    await enter('teresa@exemplo.com')
    expect(await cloud.copy.readCopy()).toBeNull()
    expect((await cloud.wall.intentions({ mine: true })).itens).toEqual([])
  })
})
