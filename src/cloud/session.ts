import { browserStore, isRecord, readJson, writeJson, type KeyValueStore } from '../storage/store'
import type { AuthUser, Backend } from './backend'
import type { AccountActions, Deletion, Session, SignInAgain } from './client'
import type { ApiErrorCode, Profile, ProfileInput } from './contract'
import { CloudError, cloudErrorCode } from './errors'
import { createTurns } from './inTurn'
import { observable, type Observable } from './observable'
import { pendingDeletion } from './pendingDeletion'

const KEY = 'conta'

interface Kept {
  readonly id: string
  readonly email: string | null
  readonly isEmailConfirmed: boolean
  readonly perfil: Profile | null
}

export const SIGNED_OUT: Session = { status: 'fora', profile: null, email: null, isEmailConfirmed: false, deletion: null }

export interface SessionStore extends Observable<Session> {
  readonly person: () => string | null
  readonly actions: AccountActions
  readonly check: () => Promise<void>
  readonly refused: (code: ApiErrorCode) => void
}

function parseProfile(raw: unknown): Profile | null {
  if (!isRecord(raw) || typeof raw.id !== 'string' || typeof raw.nome !== 'string') return null
  return { id: raw.id, nome: raw.nome, criadoEm: typeof raw.criadoEm === 'string' ? raw.criadoEm : '', modera: raw.modera === true, suspenso: raw.suspenso === true }
}

function loadKept(store: KeyValueStore | undefined): Kept | null {
  const raw = readJson(store, KEY)
  if (!isRecord(raw) || typeof raw.id !== 'string') return null
  return { id: raw.id, email: typeof raw.email === 'string' ? raw.email : null, isEmailConfirmed: raw.isEmailConfirmed !== false, perfil: parseProfile(raw.perfil) }
}

function toSession(kept: Kept | null, deletionOf: (id: string) => Deletion | null): Session {
  if (!kept) return SIGNED_OUT
  const { id, perfil, email, isEmailConfirmed } = kept
  return { status: perfil ? 'dentro' : 'sem-perfil', profile: perfil, email, isEmailConfirmed, deletion: perfil ? null : deletionOf(id) }
}

export function createSession({ auth, profile }: Pick<Backend, 'auth' | 'profile'>, store: KeyValueStore | undefined = browserStore()): SessionStore {
  let kept = loadKept(store)
  let isSwitching = false
  const inTurn = createTurns()
  const pending = pendingDeletion(store)
  const session = observable(toSession(kept, pending.of))

  const keep = (next: Kept | null) => {
    kept = next
    writeJson(store, KEY, next)
    session.set(toSession(next, pending.of))
  }

  const enter = async (signIn: () => Promise<AuthUser>, readProfile: () => Promise<Profile | null>) => {
    const user = await signIn()
    try {
      const perfil = await readProfile()
      if (perfil) pending.forget(user.id)
      keep({ ...user, perfil })
    } catch (error) {
      await auth.leave()
      keep(null)
      throw error
    }
  }

  const isStill = (person: Kept) => kept?.id === person.id

  const leave = async () => {
    await auth.leave()
    keep(null)
  }

  const signInAgain = async (again: SignInAgain, person: Kept) => {
    isSwitching = true
    try {
      const user = await (again.com === 'google' ? auth.enterWithGoogle() : auth.enterWithPassword(person.email ?? '', again.senha))
      if (user.id === person.id && isStill(person)) return
      await auth.leave()
      keep(null)
      throw new CloudError('outra-pessoa')
    } finally {
      isSwitching = false
    }
  }

  const mustBeInside = async (person: Kept) => {
    const user = await auth.current()
    if (user?.id !== person.id || !isStill(person)) throw new CloudError('login-antigo')
  }

  const eraseAll = async (person: Kept) => {
    await mustBeInside(person)
    await profile.deleteProfile()
    try {
      await mustBeInside(person)
      await auth.deleteUser()
    } catch (error) {
      pending.remember(person.id, pending.of(person.id) ?? 'pedido')
      if (isStill(person)) keep({ ...person, perfil: null })
      throw error
    }
    pending.forget(person.id)
    if (isStill(person)) keep(null)
  }

  const deleteAccount = async (again?: SignInAgain) => {
    const person = kept
    if (!person) throw new CloudError('sem-conta')
    if (again) await signInAgain(again, person)
    await inTurn(async () => {
      if (!again && !(await auth.isRecent())) throw new CloudError('login-antigo')
      await eraseAll(person)
    })
  }

  const saveProfile = async (input: ProfileInput, person: Kept | null) => {
    const perfil = await profile.saveProfile(input).catch(explainRefusal)
    if (!kept || !person || !isStill(person)) return
    pending.forget(kept.id)
    keep({ ...kept, perfil })
  }

  const explainRefusal = async (error: unknown): Promise<never> => {
    if (cloudErrorCode(error) !== 'sem-conta') throw error
    const user = await auth.refresh().catch(() => null)
    throw user && user.id === kept?.id ? new CloudError('recem-apagada', { cause: error }) : error
  }

  const refused = (code: ApiErrorCode) => {
    if (!kept) return
    if (code === 'sem-perfil') keep({ ...kept, perfil: null })
    if (code === 'sem-conta') keep(null)
    if (code === 'email-nao-confirmado') keep({ ...kept, isEmailConfirmed: false })
  }

  return {
    read: session.read,
    subscribe: session.subscribe,
    person: () => kept?.id ?? null,
    refused,
    check: async () => {
      const before = kept
      if (!before || isSwitching) return
      try {
        const user = await (before.isEmailConfirmed ? auth.current() : auth.refresh())
        const perfil = user && (await profile.readProfile())
        if (kept === before && !isSwitching) keep(user && { ...user, perfil })
      } catch (error) {
        const code = cloudErrorCode(error)
        if (code === 'sem-conta' && kept === before && !isSwitching) keep(null)
        else if (code !== 'sem-rede') console.error('Falha ao conferir a conta', error)
      }
    },
    actions: {
      enterWithGoogle: () => enter(auth.enterWithGoogle, profile.readProfile),
      enterWithPassword: (email, password) => enter(() => auth.enterWithPassword(email, password), profile.readProfile),
      createWithPassword: (email, password) => enter(() => auth.createWithPassword(email, password), async () => null),
      sendNewPassword: auth.sendNewPassword,
      sendConfirmation: auth.sendConfirmation,
      confirmEmail: async () => {
        const user = await auth.refresh()
        if (!user || user.id !== kept?.id) throw new CloudError('sem-conta')
        if (!user.isEmailConfirmed) throw new CloudError('email-nao-confirmado')
        keep({ ...kept, isEmailConfirmed: true })
      },
      saveProfile: (input) => {
        const person = kept
        return inTurn(() => saveProfile(input, person))
      },
      refuseAge: () => {
        if (!kept) return
        pending.remember(kept.id, 'idade')
        keep({ ...kept, perfil: null })
      },
      leave: () => inTurn(leave),
      deleteAccount,
    },
  }
}
