import { describe, expect, it } from 'vitest'
import { isActive, loadNovenas, novenaDay, novenaFor, parseNovenas, persistNovenas, startNovena, stopNovena, visibleNovenas } from './novenas'
import { memoryStore } from './store'

describe('novenas', () => {
  it('conta o dia a partir do início', () => {
    const progress = { prayerId: 'n', startDate: '2026-12-09' }
    expect(novenaDay(progress, '2026-12-09')).toBe(1)
    expect(novenaDay(progress, '2026-12-12')).toBe(4)
    expect(novenaDay(progress, '2027-01-01')).toBe(24)
  })

  it('termina depois do nono dia', () => {
    const progress = { prayerId: 'n', startDate: '2026-12-01' }
    expect(isActive(progress, '2026-12-09')).toBe(true)
    expect(isActive(progress, '2026-12-10')).toBe(false)
    expect(isActive(progress, '2026-11-30')).toBe(false)
  })

  it('mostra a novena em curso e, só no dia seguinte ao fim, a concluída', () => {
    const progress = { prayerId: 'n', startDate: '2026-12-01' }
    expect(visibleNovenas([progress], '2026-12-09')).toEqual([progress])
    expect(visibleNovenas([progress], '2026-12-10')).toEqual([progress])
    expect(visibleNovenas([progress], '2026-12-11')).toEqual([])
    expect(visibleNovenas([progress], '2026-11-30')).toEqual([])
  })

  it('começar de novo reinicia a data sem duplicar', () => {
    const once = startNovena([], 'n', '2026-12-01')
    const again = startNovena(once, 'n', '2026-12-12')
    expect(again).toEqual([{ prayerId: 'n', startDate: '2026-12-12' }])
    expect(once[0].startDate).toBe('2026-12-01')
    expect(novenaFor(again, 'n')?.startDate).toBe('2026-12-12')
    expect(stopNovena(again, 'n')).toEqual([])
  })

  it('valida o que vem do armazenamento', () => {
    expect(parseNovenas('x')).toEqual([])
    expect(
      parseNovenas([{ prayerId: 'a', startDate: '2026-12-01' }, { prayerId: 'a', startDate: '2026-12-02' }, { prayerId: 'b', startDate: 'ontem' }, { prayerId: '' }]),
    ).toEqual([{ prayerId: 'a', startDate: '2026-12-01' }])
  })

  it('salva e carrega', () => {
    const store = memoryStore()
    const items = startNovena([], 'n', '2026-12-12')
    persistNovenas(items, store)
    expect(loadNovenas(store)).toEqual(items)
  })
})
