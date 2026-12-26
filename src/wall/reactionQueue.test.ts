import { describe, expect, it, vi } from 'vitest'
import type { ReactionCount } from '../cloud/contract'
import { createReactionQueue } from './reactionQueue'

const count = (oracoes: number): ReactionCount => ({ coracoes: 0, oracoes, minhas: [] })

describe('fila de reações', () => {
  it('com a internet lenta, vai um envio por vez e vale o último toque', async () => {
    const send = createReactionQueue()
    const answers: ((value: ReactionCount) => void)[] = []
    const push = vi.fn((isOn: boolean) => new Promise<ReactionCount>((resolve) => answers.push(() => resolve(count(isOn ? 1 : 0)))))

    const first = send('a', true, push)
    expect(await send('a', false, push)).toEqual({ kind: 'esperando' })
    expect(push).toHaveBeenCalledTimes(1)
    answers[0](count(1))
    await vi.waitFor(() => expect(push).toHaveBeenCalledTimes(2))
    answers[1](count(0))

    expect(push.mock.calls.map(([isOn]) => isOn)).toEqual([true, false])
    expect(await first).toEqual({ kind: 'pronto', count: count(0) })
  })

  it('tocar, destocar e tocar enquanto espera não manda nada a mais', async () => {
    const send = createReactionQueue()
    const push = vi.fn(async () => count(1))
    const first = send('a', true, push)
    void send('a', false, push)
    void send('a', true, push)
    await first
    expect(push).toHaveBeenCalledTimes(1)
  })

  it('se falhar, diz como o servidor ficou e aceita tentar de novo', async () => {
    const send = createReactionQueue()
    const error = new Error('rede')
    const result = await send('a', true, () => Promise.reject(error))
    expect(result).toEqual({ kind: 'falhou', isOn: false, error })
    expect(await send('a', true, async () => count(1))).toEqual({ kind: 'pronto', count: count(1) })
  })

  it('desfazer enquanto o envio estoura o tempo manda o desfazer, porque o primeiro pode ter chegado', async () => {
    const send = createReactionQueue()
    let timeOut: (error: Error) => void = () => undefined
    const push = vi.fn((isOn: boolean) => (isOn ? new Promise<ReactionCount>((_, reject) => (timeOut = reject)) : Promise.resolve(count(0))))
    const first = send('a', true, push)
    void send('a', false, push)
    timeOut(new Error('tempo'))
    expect(await first).toEqual({ kind: 'pronto', count: count(0) })
    expect(push.mock.calls.map(([isOn]) => isOn)).toEqual([true, false])
  })

  it('se nem o último toque passar, volta ao que o servidor confirmou', async () => {
    const send = createReactionQueue()
    const error = new Error('rede')
    const answers = [Promise.resolve(count(1)), Promise.reject(error)]
    const push = vi.fn(() => answers[push.mock.calls.length - 1])
    const first = send('a', true, push)
    void send('a', false, push)
    expect(await first).toEqual({ kind: 'falhou', isOn: true, error })
  })

  it('pedidos diferentes não esperam um pelo outro', async () => {
    const send = createReactionQueue()
    void send('a', true, () => new Promise(() => {}))
    expect((await send('b', true, async () => count(1))).kind).toBe('pronto')
  })
})
