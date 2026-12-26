import { beforeEach, describe, expect, it } from 'vitest'
import type { AuthUser } from '../cloud/backend'
import type { AccountActions } from '../cloud/client'
import { accountWithCopy } from '../cloud/service'
import { createSession } from '../cloud/session'
import { accountKey, draftStore, NEW_INTENTION } from './drafts'

const ANA: AuthUser = { id: 'login-ana', email: 'ana@exemplo.com', isEmailConfirmed: true }
const PROFILE = { id: 'p1', nome: 'Ana', criadoEm: '', modera: false, suspenso: false }
const nothing = async () => undefined

async function enterAndWrite() {
  const auth = {
    current: async () => ANA, refresh: async () => ANA, enterWithGoogle: async () => ANA, enterWithPassword: async () => ANA, createWithPassword: async () => ANA,
    sendNewPassword: nothing, sendConfirmation: nothing, token: async () => 'token', isRecent: async () => true, leave: nothing, deleteUser: nothing,
  }
  const profile = { readProfile: async () => PROFILE, saveProfile: async () => PROFILE, deleteProfile: nothing }
  const session = createSession({ auth, profile }, undefined)
  const account: AccountActions = accountWithCopy(session.actions, { flush: nothing, forget: () => undefined })
  await account.enterWithGoogle()
  draftStore.write(accountKey(session.read()), NEW_INTENTION, { texto: 'Rezem por mim', semNome: true })
  return { session, account }
}

const keptText = (key: string) => draftStore.read(key, NEW_INTENTION).texto

describe('rascunho e conta', () => {
  beforeEach(() => draftStore.forget())

  it.each(['sem-conta', 'sem-perfil'] as const)('o servidor responde %s: o texto espera e volta quando a pessoa entra', async (code) => {
    const { session, account } = await enterAndWrite()
    session.refused(code)
    expect(session.read().status).not.toBe('dentro')
    expect(draftStore.hasText(accountKey(session.read()))).toBe(true)
    await account.enterWithGoogle()
    expect(keptText(accountKey(session.read()))).toBe('Rezem por mim')
  })

  it('quem sai da conta ou a apaga não deixa texto para trás', async () => {
    const leaving = await enterAndWrite()
    await leaving.account.leave()
    expect(keptText(ANA.email ?? '')).toBe('')
    const deleting = await enterAndWrite()
    await deleting.account.deleteAccount()
    expect(draftStore.hasText('')).toBe(false)
  })
})
