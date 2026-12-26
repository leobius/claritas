import { beforeEach, describe, expect, it, vi } from 'vitest'
import { memoryStore, type KeyValueStore } from '../storage/store'
import type { AuthPort, AuthUser, ProfileApi } from './backend'
import type { Profile } from './contract'
import { CloudError, type CloudErrorCode } from './errors'
import { createSession } from './session'

const PROFILE: Profile = { id: 'perfil-1', nome: 'Teresa', criadoEm: '2027-01-02T00:00:00Z', modera: false, suspenso: false }
const USER = { id: 'login-1', email: 'teresa@exemplo.com', isEmailConfirmed: true }
const OTHER = { id: 'login-2', email: 'outra@exemplo.com', isEmailConfirmed: true }
const fails = (code: CloudErrorCode) => async () => {
  throw new CloudError(code)
}

function deferred<T>() {
  let resolve: (value: T) => void = () => undefined
  const promise = new Promise<T>((settle) => {
    resolve = settle
  })
  return { promise, resolve }
}

function fakes(auth: Partial<AuthPort> = {}, profile: Partial<ProfileApi> = {}) {
  const done: string[] = []
  const login: { current: AuthUser } = { current: USER }
  let inside: AuthUser | null = USER
  const enter = async () => {
    inside = login.current
    return inside
  }
  const port: AuthPort = {
    current: async () => inside,
    refresh: async () => inside,
    enterWithGoogle: enter,
    enterWithPassword: enter,
    createWithPassword: enter,
    sendNewPassword: async () => undefined,
    sendConfirmation: async () => void done.push('e-mail de confirmação'),
    token: async () => 'token',
    isRecent: async () => true,
    leave: async () => {
      inside = null
      done.push('saiu')
    },
    deleteUser: async () => void done.push('login apagado'),
    ...auth,
  }
  const api: ProfileApi = {
    readProfile: async () => PROFILE,
    saveProfile: async ({ nome }) => ({ ...PROFILE, nome }),
    deleteProfile: async () => void done.push('dados apagados'),
    ...profile,
  }
  return { backend: { auth: port, profile: api }, done, login }
}

describe('sessão', () => {
  let store: KeyValueStore
  beforeEach(() => {
    store = memoryStore()
  })

  it('entra, lembra e abre já dentro da próxima vez, sem rede', async () => {
    const session = createSession(fakes().backend, store)
    expect(session.read().status).toBe('fora')
    await session.actions.enterWithGoogle()
    expect(session.read()).toEqual({ status: 'dentro', profile: PROFILE, email: USER.email, isEmailConfirmed: true, deletion: null })
    expect(session.person()).toBe('login-1')

    const offline = createSession(fakes({ current: fails('sem-rede') }).backend, store)
    expect(offline.read().status).toBe('dentro')
    await offline.check()
    expect(offline.read()).toEqual({ status: 'dentro', profile: PROFILE, email: USER.email, isEmailConfirmed: true, deletion: null })
  })

  it('pede o perfil a quem acabou de criar a conta, e entra depois de salvar', async () => {
    const session = createSession(fakes({}, { readProfile: async () => null }).backend, store)
    await session.actions.createWithPassword('teresa@exemplo.com', 'segredo')
    expect(session.read().status).toBe('sem-perfil')
    await session.actions.saveProfile({ nome: 'Teresinha', nascimento: '2000-01-01', termos: 1 })
    expect(session.read()).toMatchObject({ status: 'dentro', profile: { nome: 'Teresinha' } })
  })

  it('continua fora quando a senha está errada ou o servidor não responde', async () => {
    const wrong = createSession(fakes({ enterWithPassword: fails('senha-errada') }).backend, store)
    await expect(wrong.actions.enterWithPassword('a@b.c', 'x')).rejects.toMatchObject({ code: 'senha-errada' })
    expect(wrong.read().status).toBe('fora')

    const { backend, done } = fakes({}, { readProfile: fails('sem-rede') })
    const silent = createSession(backend, store)
    await expect(silent.actions.enterWithGoogle()).rejects.toMatchObject({ code: 'sem-rede' })
    expect(silent.read().status).toBe('fora')
    expect(done).toEqual(['saiu'])
  })

  it('sai sozinha quando o login não vale mais e volta ao perfil quando ele sumiu do servidor', async () => {
    await createSession(fakes().backend, store).actions.enterWithGoogle()
    const gone = createSession(fakes({}, { readProfile: async () => null }).backend, store)
    await gone.check()
    expect(gone.read().status).toBe('sem-perfil')

    const expired = createSession(fakes({ current: async () => null }).backend, store)
    await expired.check()
    expect(expired.read().status).toBe('fora')
    expect(createSession(fakes().backend, store).read().status).toBe('fora')
  })

  it('não volta para dentro se a pessoa saiu enquanto a conta era conferida', async () => {
    const session = createSession(fakes().backend, store)
    await session.actions.enterWithGoogle()
    const checking = session.check()
    await session.actions.leave()
    await checking
    expect(session.read().status).toBe('fora')
  })

  it('apaga os dados antes do login', async () => {
    const { backend, done } = fakes()
    const session = createSession(backend, store)
    await session.actions.enterWithGoogle()
    await session.actions.deleteAccount()
    expect(done).toEqual(['dados apagados', 'login apagado'])
    expect(session.read().status).toBe('fora')
  })

  it('pede para entrar de novo antes de apagar qualquer coisa', async () => {
    const { backend, done } = fakes({ isRecent: async () => false })
    const session = createSession(backend, store)
    await session.actions.enterWithGoogle()
    await expect(session.actions.deleteAccount()).rejects.toMatchObject({ code: 'login-antigo' })
    expect(done).toEqual([])
    await session.actions.deleteAccount({ com: 'senha', senha: 'segredo' })
    expect(done).toEqual(['dados apagados', 'login apagado'])
  })

  it('nunca apaga a conta de outra pessoa que entrou por engano, nem no segundo toque', async () => {
    const { backend, done, login } = fakes({ isRecent: async () => false })
    const session = createSession(backend, store)
    await session.actions.enterWithGoogle()
    login.current = OTHER
    await expect(session.actions.deleteAccount({ com: 'google' })).rejects.toMatchObject({ code: 'outra-pessoa' })
    expect(session.read().status).toBe('fora')
    await expect(session.actions.deleteAccount()).rejects.toMatchObject({ code: 'sem-conta' })
    expect(done).toEqual(['saiu'])

    login.current = USER
    await session.actions.enterWithGoogle()
    await session.actions.deleteAccount({ com: 'google' })
    expect(done).toEqual(['saiu', 'dados apagados', 'login apagado'])
  })

  it('quem sai enquanto a conta é apagada espera, e quem entra depois não perde a sua', async () => {
    const network = deferred<void>()
    const { backend, done, login } = fakes({}, { deleteProfile: () => network.promise })
    const session = createSession(backend, store)
    await session.actions.enterWithGoogle()
    const deleting = session.actions.deleteAccount()
    const leaving = session.actions.leave()
    await Promise.resolve()
    expect(done).toEqual([])
    network.resolve()
    await Promise.all([deleting, leaving])
    expect(done).toEqual(['login apagado', 'saiu'])
    login.current = OTHER
    await session.actions.enterWithGoogle()
    expect(session.person()).toBe('login-2')
  })

  it('se o login do aparelho muda no meio, não apaga o da outra pessoa nem volta à tela de antes', async () => {
    const network = deferred<void>()
    const { backend, done, login } = fakes({}, { deleteProfile: () => network.promise })
    const session = createSession(backend, store)
    await session.actions.enterWithGoogle()
    const deleting = session.actions.deleteAccount()
    await vi.waitFor(() => expect(session.person()).toBe('login-1'))
    session.refused('sem-conta')
    login.current = OTHER
    await session.actions.enterWithGoogle()
    network.resolve()
    await expect(deleting).rejects.toMatchObject({ code: 'login-antigo' })
    expect(done).toEqual([])
    expect(session.person()).toBe('login-2')
  })

  it('o perfil salvo por quem já saiu não vai para quem entrou depois', async () => {
    const saving = deferred<Profile>()
    const { backend, login } = fakes({}, { readProfile: async () => null, saveProfile: () => saving.promise })
    const session = createSession(backend, store)
    await session.actions.enterWithGoogle()
    const saved = session.actions.saveProfile({ nome: 'Teresa', nascimento: '2000-01-01', termos: 1 })
    session.refused('sem-conta')
    login.current = OTHER
    await session.actions.enterWithGoogle()
    saving.resolve(PROFILE)
    await saved
    expect(session.read()).toMatchObject({ status: 'sem-perfil', email: OTHER.email })
  })

  it('não apaga nada se o login do aparelho já é de outra pessoa', async () => {
    const { backend, done } = fakes({ current: async () => OTHER })
    const session = createSession(backend, store)
    await session.actions.enterWithGoogle()
    await expect(session.actions.deleteAccount()).rejects.toMatchObject({ code: 'login-antigo' })
    expect(done).toEqual([])
  })

  it('continua dentro quando a senha está errada ou a rede cai ao entrar de novo para apagar', async () => {
    const session = createSession(fakes({ enterWithPassword: fails('senha-errada') }, { deleteProfile: fails('sem-rede') }).backend, store)
    await session.actions.enterWithGoogle()
    await expect(session.actions.deleteAccount({ com: 'senha', senha: 'x' })).rejects.toMatchObject({ code: 'senha-errada' })
    await expect(session.actions.deleteAccount({ com: 'google' })).rejects.toMatchObject({ code: 'sem-rede' })
    expect(session.read()).toMatchObject({ status: 'dentro', deletion: null })
  })

  it('lembra o que falta apagar mesmo depois de sair, e só para a mesma pessoa', async () => {
    const { backend, login } = fakes({ deleteUser: fails('sem-rede') }, { readProfile: async () => null })
    const session = createSession(backend, store)
    await session.actions.enterWithGoogle()
    await expect(session.actions.deleteAccount()).rejects.toMatchObject({ code: 'sem-rede' })
    await session.actions.leave()
    expect(session.read()).toMatchObject({ status: 'fora', deletion: null })

    login.current = OTHER
    await session.actions.enterWithGoogle()
    expect(session.read()).toMatchObject({ status: 'sem-perfil', deletion: null })
    await session.actions.leave()
    login.current = USER
    const reopened = createSession(backend, store)
    await reopened.actions.enterWithGoogle()
    expect(reopened.read()).toMatchObject({ status: 'sem-perfil', deletion: 'pedido' })

    await reopened.actions.leave()
    login.current = OTHER
    await reopened.actions.enterWithGoogle()
    reopened.actions.refuseAge()
    await reopened.actions.leave()
    login.current = USER
    await reopened.actions.enterWithGoogle()
    expect(reopened.read().deletion).toBe('pedido')
  })

  it('lembra que a conta foi recusada pela idade até o login ser apagado', async () => {
    const { backend, done } = fakes({}, { readProfile: async () => null })
    const session = createSession(backend, store)
    await session.actions.createWithPassword('davi@exemplo.com', 'segredo')
    session.actions.refuseAge()
    expect(session.read()).toMatchObject({ status: 'sem-perfil', deletion: 'idade' })
    await session.actions.leave()
    const reopened = createSession(backend, store)
    await reopened.actions.enterWithPassword('davi@exemplo.com', 'segredo')
    expect(reopened.read().deletion).toBe('idade')
    await reopened.actions.deleteAccount()
    expect(done).toContain('login apagado')
    await reopened.actions.enterWithGoogle()
    expect(reopened.read().deletion).toBeNull()
  })

  it('lembra que falta apagar o login quando a rede cai no meio, e termina depois', async () => {
    const session = createSession(fakes({ deleteUser: fails('sem-rede') }).backend, store)
    await session.actions.enterWithGoogle()
    await expect(session.actions.deleteAccount()).rejects.toMatchObject({ code: 'sem-rede' })
    expect(session.read()).toMatchObject({ status: 'sem-perfil', deletion: 'pedido' })

    const { backend, done } = fakes({}, { readProfile: async () => null })
    const reopened = createSession(backend, store)
    await reopened.check()
    expect(reopened.read().deletion).toBe('pedido')
    await reopened.actions.enterWithGoogle()
    expect(reopened.read().deletion).toBe('pedido')
    await reopened.actions.deleteAccount()
    expect(done).toContain('login apagado')
    expect(reopened.read()).toMatchObject({ status: 'fora', deletion: null })
  })

  it('sabe quando o e-mail ainda não foi confirmado, e confere de novo quando a pessoa diz que sim', async () => {
    const waiting = { ...USER, isEmailConfirmed: false }
    const refresh = vi.fn<AuthPort['refresh']>().mockResolvedValue(waiting)
    const session = createSession(fakes({ createWithPassword: async () => waiting, refresh }).backend, store)
    await session.actions.createWithPassword('teresa@exemplo.com', 'segredo')
    expect(session.read().isEmailConfirmed).toBe(false)
    await expect(session.actions.confirmEmail()).rejects.toMatchObject({ code: 'email-nao-confirmado' })
    refresh.mockResolvedValue(USER)
    await session.actions.confirmEmail()
    expect(session.read().isEmailConfirmed).toBe(true)
    session.refused('email-nao-confirmado')
    expect(session.read().isEmailConfirmed).toBe(false)
    await session.check()
    expect(session.read().isEmailConfirmed).toBe(true)
  })

  it('explica quando a conta foi apagada há pouco e o servidor ainda não aceita outra', async () => {
    const gone = { readProfile: async () => null, saveProfile: fails('sem-conta') }
    const input = { nome: 'Teresa', nascimento: '2000-01-01', termos: 1 }
    const session = createSession(fakes({}, gone).backend, store)
    await session.actions.enterWithGoogle()
    await expect(session.actions.saveProfile(input)).rejects.toMatchObject({ code: 'recem-apagada' })

    const expired = createSession(fakes({ refresh: async () => null }, gone).backend, store)
    await expired.actions.enterWithGoogle()
    await expect(expired.actions.saveProfile(input)).rejects.toMatchObject({ code: 'sem-conta' })
  })

  it('obedece quando o servidor diz que a conta ou o perfil não existem', async () => {
    const session = createSession(fakes().backend, store)
    session.refused('sem-perfil')
    expect(session.read().status).toBe('fora')
    await session.actions.enterWithGoogle()
    session.refused('sem-perfil')
    expect(session.read().status).toBe('sem-perfil')
    session.refused('sem-conta')
    expect(session.read().status).toBe('fora')
  })
})
