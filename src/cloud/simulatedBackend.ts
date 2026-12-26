import { todayKey } from '../liturgy/dates'
import { cleanName } from '../storage/preferences'
import { isOldEnough } from './age'
import type { AuthPort, AuthUser, Backend, ProfileApi } from './backend'
import type { CopyApi } from './client'
import { LIMITS, TERMS_VERSION, type CloudCopy, type Profile, type ProfileInput } from './contract'
import { CloudError } from './errors'
import { network, simulatedStore, type SimulatedStore } from './simulatedStore'
import { forgetPerson, isSuspended, simulatedWall } from './simulatedWall'

const GOOGLE_EMAIL = 'voce@exemplo.com'
const MODERATOR = 'modera'
const LONG_AGO = 'antigo'
const PASSWORD_MIN = 6

interface Account {
  readonly id: string
  readonly email: string
  readonly senha: string | null
  readonly confirmado?: boolean
  readonly perfil: Profile | null
}

interface Inside {
  readonly id: string
  readonly faltaEntrarDeNovo: boolean
}

type Accounts = Readonly<Record<string, Account>>
type Copies = Readonly<Record<string, CloudCopy>>

interface People {
  readonly all: () => Accounts
  readonly put: (account: Account) => void
  readonly remove: (id: string) => void
  readonly inside: () => Account | null
}

function peopleIn(store: SimulatedStore): People {
  const all = () => store.read<Accounts>('contas', {})
  return {
    all,
    put: (account) => store.write('contas', { ...all(), [account.id]: account }),
    remove: (id) => store.write('contas', Object.fromEntries(Object.entries(all()).filter(([key]) => key !== id))),
    inside: () => all()[store.read<Inside | null>('dentro', null)?.id ?? ''] ?? null,
  }
}

const isConfirmed = ({ confirmado }: Account) => confirmado !== false

function toUser(account: Account): AuthUser {
  return { id: account.id, email: account.email, isEmailConfirmed: isConfirmed(account) }
}

function simulatedAuth(store: SimulatedStore, people: People): AuthPort {
  const byEmail = (email: string) => Object.values(people.all()).find((item) => item.email === email.toLowerCase())
  const enter = (account: Account): AuthUser => {
    const before = store.read<Inside | null>('dentro', null)
    store.write('dentro', { id: account.id, faltaEntrarDeNovo: account.email.startsWith(LONG_AGO) && before?.id !== account.id })
    return toUser(account)
  }
  const create = (email: string, senha: string | null): AuthUser => {
    const account: Account = { id: crypto.randomUUID(), email: email.toLowerCase(), senha, confirmado: senha === null, perfil: null }
    people.put(account)
    return enter(account)
  }
  return {
    current: async () => {
      const account = people.inside()
      return account && toUser(account)
    },
    refresh: async () => {
      await network()
      const account = people.inside()
      return account && toUser(account)
    },
    enterWithGoogle: async () => {
      await network()
      const known = byEmail(GOOGLE_EMAIL)
      return known ? enter(known) : create(GOOGLE_EMAIL, null)
    },
    enterWithPassword: async (email, password) => {
      await network()
      const known = byEmail(email)
      if (!known || known.senha !== password) throw new CloudError('senha-errada')
      return enter(known)
    },
    createWithPassword: async (email, password) => {
      await network()
      if (byEmail(email)) throw new CloudError('email-em-uso')
      if (password.length < PASSWORD_MIN) throw new CloudError('senha-fraca')
      return create(email, password)
    },
    sendNewPassword: network,
    sendConfirmation: async () => {
      await network()
      const account = people.inside()
      if (account) people.put({ ...account, confirmado: true })
    },
    token: async () => people.inside()?.id ?? null,
    isRecent: async () => !store.read<Inside | null>('dentro', null)?.faltaEntrarDeNovo,
    leave: async () => store.write('dentro', null),
    deleteUser: async () => {
      await network()
      const account = people.inside()
      if (account) people.remove(account.id)
      store.write('dentro', null)
    },
  }
}

function checkedName(raw: string): string {
  const nome = cleanName(raw)
  if (nome.length < LIMITS.nome.min) throw new CloudError('texto-invalido')
  return nome
}

function newProfile(account: Account, { nome, nascimento, termos, autorizaFe }: ProfileInput): Profile {
  if (termos !== TERMS_VERSION || !autorizaFe) throw new CloudError('termos')
  if (!nascimento || !isOldEnough(nascimento, todayKey())) throw new CloudError('idade')
  return { id: account.id, nome: checkedName(nome), criadoEm: new Date().toISOString(), modera: account.email.startsWith(MODERATOR), suspenso: false }
}

function simulatedProfile(store: SimulatedStore, people: People): ProfileApi {
  const enter = async (): Promise<Account> => {
    await network()
    const account = people.inside()
    if (!account) throw new CloudError('sem-conta')
    return account
  }
  return {
    readProfile: async () => {
      const { id, perfil } = await enter()
      return perfil && { ...perfil, suspenso: isSuspended(id, store) }
    },
    saveProfile: async (input) => {
      const account = await enter()
      if (isSuspended(account.id, store)) throw new CloudError('suspenso')
      const perfil = account.perfil ? { ...account.perfil, nome: checkedName(input.nome) } : newProfile(account, input)
      people.put({ ...account, perfil })
      return perfil
    },
    deleteProfile: async () => {
      const account = await enter()
      people.put({ ...account, perfil: null })
      store.write('copias', Object.fromEntries(Object.entries(store.read<Copies>('copias', {})).filter(([id]) => id !== account.id)))
      forgetPerson(account.id, store)
    },
  }
}

function simulatedCopy(store: SimulatedStore, whoAmI: () => Profile): CopyApi {
  const copies = () => store.read<Copies>('copias', {})
  return {
    readCopy: async () => {
      await network()
      return copies()[whoAmI().id] ?? null
    },
    saveCopy: async ({ base, dados }) => {
      await network()
      const { id } = whoAmI()
      const current = copies()[id]?.versao ?? 0
      if (base !== current) throw new CloudError('conflito')
      if (new TextEncoder().encode(dados).length > LIMITS.copiaBytes) throw new CloudError('grande-demais')
      const saved = { versao: current + 1, salvaEm: new Date().toISOString() }
      store.write('copias', { ...copies(), [id]: { ...saved, dados } })
      return saved
    },
  }
}

export function simulatedBackend(store: SimulatedStore = simulatedStore()): Backend {
  const people = peopleIn(store)
  const whoAmI = (): Profile => {
    const account = people.inside()
    if (!account) throw new CloudError('sem-conta')
    if (!account.perfil) throw new CloudError('sem-perfil')
    return account.perfil
  }
  const isInsideConfirmed = () => {
    const account = people.inside()
    return account !== null && isConfirmed(account)
  }
  return {
    auth: simulatedAuth(store, people),
    profile: simulatedProfile(store, people),
    copy: simulatedCopy(store, whoAmI),
    wall: simulatedWall(whoAmI, isInsideConfirmed, store),
  }
}
