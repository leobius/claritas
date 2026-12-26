import { beforeEach, describe, expect, it, vi } from 'vitest'
import { createBackup } from '../storage/backup'
import { storedReplacements, trackUnsaved } from '../storage/changes'
import { deleteNote, loadNotes, persistNotes, updateNote } from '../storage/notes'
import { memoryStore, type KeyValueStore } from '../storage/store'
import type { CopyApi } from './client'
import { LIMITS, type CloudCopy } from './contract'
import { createCopySync, QUIET_MS, RETRY_MS, type Timers } from './copySync'
import { CloudError, type CloudErrorCode } from './errors'

const SUNDAY = '2027-01-03'

function fakeServer() {
  const state = { copy: null as CloudCopy | null, saves: 0, reads: 0, before: null as CloudErrorCode | null, after: null as CloudErrorCode | null }
  const api: CopyApi = {
    readCopy: async () => {
      if (state.before) throw new CloudError(state.before)
      state.reads += 1
      return state.copy
    },
    saveCopy: async ({ base, dados }) => {
      if (state.before) throw new CloudError(state.before)
      if (base !== (state.copy?.versao ?? 0)) throw new CloudError('conflito')
      state.saves += 1
      state.copy = { versao: base + 1, salvaEm: `2027-01-02T10:00:0${state.saves}Z`, dados }
      if (state.after) throw new CloudError(state.after)
      return { versao: state.copy.versao, salvaEm: state.copy.salvaEm }
    },
  }
  return { state, api }
}

function fakeTimers() {
  const waiting = new Map<number, { readonly run: () => void; readonly ms: number }>()
  let last = 0
  const timers: Timers = {
    set: (run, ms) => {
      last += 1
      waiting.set(last, { run, ms })
      return last
    },
    clear: (id) => void waiting.delete(id),
  }
  const fire = async () => {
    const due = [...waiting.values()]
    waiting.clear()
    due.forEach(({ run }) => run())
    await vi.waitFor(() => undefined)
    await new Promise((resolve) => setTimeout(resolve, 5))
  }
  return { timers, fire, delays: () => [...waiting.values()].map(({ ms }) => ms) }
}

let clock = Date.parse('2027-01-02T10:00:00Z')
const write = (store: KeyValueStore, text: string, date = SUNDAY) => {
  clock += 1000
  persistNotes(updateNote(loadNotes(store), date, 'antes', text, new Date(clock)), store)
}
const noteIn = (store: KeyValueStore, date = SUNDAY) => loadNotes(store)[date]?.antes
const noteInCloud = (copy: CloudCopy | null) => JSON.parse(copy?.dados ?? '{}').caderno?.[SUNDAY]?.antes

describe('cópia guardada na conta', () => {
  let store: KeyValueStore
  let server: ReturnType<typeof fakeServer>
  let clockwork: ReturnType<typeof fakeTimers>
  const open = (device: KeyValueStore = store) => createCopySync({ api: server.api, store: device, timers: clockwork.timers })

  beforeEach(() => {
    store = memoryStore()
    server = fakeServer()
    clockwork = fakeTimers()
    vi.useRealTimers()
  })

  it('ao entrar, manda para a conta o que está no aparelho', async () => {
    write(store, 'Pela minha família')
    const sync = open()
    await sync.start('eu')
    expect(noteInCloud(server.state.copy)).toBe('Pela minha família')
    expect(sync.read()).toEqual({ status: 'em-dia', savedAt: '2027-01-02T10:00:01Z' })
  })

  it('ao entrar num aparelho com anotações, mistura com as da conta e avisa as telas', async () => {
    const other = memoryStore()
    write(other, 'escrita no outro')
    await open(other).start('eu')
    write(store, 'escrita aqui', '2027-01-10')
    const replaced = vi.fn<() => void>()
    const stopListening = storedReplacements.listen(replaced)
    await open().start('eu')
    stopListening()
    expect(noteIn(store)).toBe('escrita no outro')
    expect(noteIn(store, '2027-01-10')).toBe('escrita aqui')
    expect(replaced).toHaveBeenCalledOnce()
    expect(server.state.copy?.versao).toBe(2)
  })

  it('espera a pessoa parar de escrever e não envia de novo o que não mudou', async () => {
    const sync = open()
    await sync.start('eu')
    write(store, 'um')
    sync.changed()
    sync.changed()
    expect(clockwork.delays()).toEqual([QUIET_MS])
    expect(server.state.saves).toBe(1)
    await clockwork.fire()
    expect(noteInCloud(server.state.copy)).toBe('um')
    sync.changed()
    await clockwork.fire()
    expect(server.state.saves).toBe(2)
  })

  it('leva para a conta o que a pessoa apagou', async () => {
    write(store, 'para apagar')
    const sync = open()
    await sync.start('eu')
    persistNotes(deleteNote(loadNotes(store), SUNDAY), store)
    sync.changed()
    await sync.flush()
    expect(noteInCloud(server.state.copy)).toBeUndefined()
    expect(noteIn(store)).toBeUndefined()
  })

  it('no conflito, lê, mistura e salva, sem perder nada dos dois', async () => {
    const other = memoryStore()
    const here = open()
    const there = open(other)
    await here.start('eu')
    await there.start('eu')
    write(other, 'do outro celular')
    there.changed()
    await there.flush()
    write(store, 'deste celular')
    here.changed()
    await here.flush()
    expect(noteIn(store)).toBe('do outro celular\n\ndeste celular')
    expect(noteInCloud(server.state.copy)).toBe('do outro celular\n\ndeste celular')
    expect(here.read().status).toBe('em-dia')
  })

  it('não repete o texto quando a resposta do envio se perde no caminho', async () => {
    const sync = open()
    await sync.start('eu')
    write(store, 'Rezar pela vó')
    server.state.after = 'sem-rede'
    sync.changed()
    await sync.flush()
    expect(sync.read().status).toBe('esperando')
    server.state.after = null
    write(store, 'Rezar muito pela vó')
    await clockwork.fire()
    expect(noteIn(store)).toBe('Rezar muito pela vó')
    expect(noteInCloud(server.state.copy)).toBe('Rezar muito pela vó')
  })

  it('sem rede, espera cada vez mais e tenta de novo', async () => {
    write(store, 'guardada só aqui')
    server.state.before = 'sem-rede'
    const sync = open()
    await sync.start('eu')
    expect(sync.read()).toEqual({ status: 'esperando', savedAt: null })
    expect(clockwork.delays()).toEqual([RETRY_MS[0]])
    await clockwork.fire()
    expect(clockwork.delays()).toEqual([RETRY_MS[1]])
    server.state.before = null
    await sync.flush()
    expect(noteInCloud(server.state.copy)).toBe('guardada só aqui')
    expect(clockwork.delays()).toEqual([])
  })

  it('pergunta antes de juntar as anotações com as de outra pessoa', async () => {
    write(store, 'da primeira pessoa')
    const sync = open()
    await sync.start('primeira')
    sync.stop()
    server.state.copy = null
    await sync.start('segunda')
    expect(sync.read()).toEqual({ status: 'outra-pessoa', savedAt: null })
    sync.changed()
    expect(clockwork.delays()).toEqual([])
    expect(server.state.copy).toBeNull()

    sync.keepApart()
    expect(sync.read().status).toBe('separada')
    const reopened = open()
    await reopened.start('segunda')
    expect(reopened.read().status).toBe('separada')
    await reopened.join()
    expect(noteInCloud(server.state.copy)).toBe('da primeira pessoa')
    expect(reopened.read().status).toBe('em-dia')
  })

  it('depois de apagar a conta, as anotações ficam no aparelho, e quem entra em seguida é perguntado', async () => {
    write(store, 'minha')
    const sync = open()
    await sync.start('primeira')
    sync.forget()
    expect(noteIn(store)).toBe('minha')
    server.state.copy = null
    await sync.start('segunda')
    expect(sync.read().status).toBe('outra-pessoa')
    expect(server.state.copy).toBeNull()
  })

  it('o envio de uma pessoa que termina depois da troca não faz a outra parecer em dia', async () => {
    write(store, 'da primeira')
    const sync = open()
    let finish = () => undefined as void
    const answered = new Promise<void>((resolve) => {
      finish = resolve
    })
    const { saveCopy } = server.api
    const slow = vi.spyOn(server.api, 'saveCopy').mockImplementationOnce(async (input) => {
      const saved = await saveCopy(input)
      await answered
      return saved
    })
    const first = sync.start('primeira')
    await vi.waitFor(() => expect(slow).toHaveBeenCalled())
    sync.stop()
    server.state.copy = null
    await sync.start('segunda')
    const joining = sync.join()
    finish()
    await Promise.all([first, joining])
    expect(sync.read().status).toBe('em-dia')
    expect(noteInCloud(server.state.copy)).toBe('da primeira')
  })

  it('quando o caderno se estraga no aparelho, traz o da conta em vez de apagá-lo', async () => {
    write(store, 'escrita com calma')
    await open().start('eu')
    store.setItem('missario:caderno', '{"2027-01-03": quebrado')
    const sync = open()
    await sync.start('eu')
    expect(noteIn(store)).toBe('escrita com calma')
    expect(noteInCloud(server.state.copy)).toBe('escrita com calma')
    expect(server.state.copy?.dados).not.toContain('quebrado')

    write(store, 'e mais isto')
    sync.changed()
    await clockwork.fire()
    expect(noteInCloud(server.state.copy)).toBe('e mais isto')
  })

  it('não mistura enquanto uma tela tem algo que o aparelho não conseguiu guardar', async () => {
    const other = memoryStore()
    write(other, 'da conta')
    server.state.copy = { versao: 3, salvaEm: '2027-01-01T00:00:00Z', dados: createBackup(other) }
    const settled = trackUnsaved()
    const sync = open()
    await sync.start('eu')
    expect(sync.read().status).toBe('sem-espaco')
    settled()
    sync.changed()
    await clockwork.fire()
    expect(sync.read().status).toBe('em-dia')
    expect(noteIn(store)).toBe('da conta')
  })

  it('a última cópia antes de sair espera o que já estava indo', async () => {
    write(store, 'primeiro')
    const sync = open()
    const starting = sync.start('eu')
    await sync.flush()
    expect(noteInCloud(server.state.copy)).toBe('primeiro')
    await starting
  })

  it('não grava por cima de uma cópia feita por uma versão mais nova do app', async () => {
    const newer = JSON.stringify({ ...JSON.parse(createBackup(memoryStore())), versao: 99 })
    server.state.copy = { versao: 5, salvaEm: '2027-01-01T00:00:00Z', dados: newer }
    write(store, 'aqui')
    const sync = open()
    await sync.start('eu')
    expect(sync.read().status).toBe('versao-nova')
    expect(server.state.copy.dados).toBe(newer)
    expect(noteIn(store)).toBe('aqui')
  })

  it('avisa quando as anotações passam do tamanho que a conta guarda', async () => {
    write(store, 'a'.repeat(LIMITS.copiaBytes))
    const sync = open()
    await sync.start('eu')
    expect(sync.read().status).toBe('grande-demais')
    expect(server.state.copy).toBeNull()
  })

  it('a resposta que chega depois de sair não muda nada', async () => {
    write(store, 'minha')
    const sync = open()
    const starting = sync.start('eu')
    sync.stop()
    await starting
    expect(sync.read()).toEqual({ status: 'parada', savedAt: null })
    expect(server.state.copy).toBeNull()
  })
})
