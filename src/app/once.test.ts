import { describe, expect, it, vi } from 'vitest'
import { once } from './once'

describe('carregar uma vez', () => {
  it('guarda o que carregou', async () => {
    const load = vi.fn(async () => 'texto')
    const read = once(load)
    expect(await Promise.all([read(), read()])).toEqual(['texto', 'texto'])
    expect(load).toHaveBeenCalledTimes(1)
  })

  it('tenta de novo depois de falhar', async () => {
    const load = vi.fn<() => Promise<string>>().mockRejectedValueOnce(new Error('sem rede')).mockResolvedValue('texto')
    const read = once(load)
    await expect(read()).rejects.toThrow('sem rede')
    expect(await read()).toBe('texto')
  })
})
