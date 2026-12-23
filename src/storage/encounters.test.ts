import { describe, expect, it } from 'vitest'
import { hasMet, loadMet, meetSaint, mergeMet, parseMet, persistMet } from './encounters'
import { memoryStore } from './store'

describe('santos conhecidos', () => {
  it('ignora dados inválidos e fica com o primeiro encontro de cada santo', () => {
    expect(parseMet(undefined)).toEqual([])
    expect(parseMet({ id: 'santa-rita' })).toEqual([])
    expect(
      parseMet([
        { id: 'santa-rita', on: '2026-12-22' },
        { id: 'santa-rita', on: '2027-01-03' },
        { id: '', on: '2026-12-22' },
        { id: 'sao-bento', on: 'ontem' },
        { id: 'sao-jorge', on: '2027-13-40' },
        'sao-jose',
      ]),
    ).toEqual([{ id: 'santa-rita', on: '2026-12-22' }])
  })

  it('guarda o dia do primeiro encontro e não muda quando a pessoa volta', () => {
    const once = meetSaint([], 'santa-rita', '2026-12-22')
    expect(once).toEqual([{ id: 'santa-rita', on: '2026-12-22' }])
    expect(meetSaint(once, 'santa-rita', '2027-02-01')).toBe(once)
    expect(hasMet(once, 'santa-rita')).toBe(true)
    expect(hasMet(once, 'sao-bento')).toBe(false)
  })

  it('não altera a lista recebida', () => {
    const before = Object.freeze([{ id: 'santa-rita', on: '2026-12-22' }])
    expect(meetSaint(before, 'sao-bento', '2026-12-23')).toHaveLength(2)
    expect(before).toHaveLength(1)
  })

  it('junta duas listas e mantém a data mais antiga', () => {
    const phone = [{ id: 'santa-rita', on: '2027-01-10' }, { id: 'sao-bento', on: '2026-12-23' }]
    const copy = [{ id: 'santa-rita', on: '2026-12-22' }, { id: 'sao-jorge', on: '2026-12-24' }]
    expect(mergeMet(phone, copy)).toEqual([
      { id: 'santa-rita', on: '2026-12-22' },
      { id: 'sao-bento', on: '2026-12-23' },
      { id: 'sao-jorge', on: '2026-12-24' },
    ])
  })

  it('salva e carrega do armazenamento', () => {
    const store = memoryStore()
    const items = meetSaint([], 'santa-rita', '2026-12-22')
    expect(persistMet(items, store)).toBe(true)
    expect(loadMet(store)).toEqual(items)
  })
})
