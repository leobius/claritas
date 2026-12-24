import { describe, expect, it } from 'vitest'
import { acceptPlace, emptyPlaces, isPrayedOn, joinGroup, loadLivingRosary, markPrayed, namePlace, nextEmptyPlace, parseLivingRosary, persistLivingRosary, setDecadeHour, startGroup, takePlace } from './livingRosary'
import { NAME_MAX } from './preferences'
import { memoryStore } from './store'

const GROUP = startGroup('Crisma 2027', 3)

describe('meu lugar no Rosário Vivo', () => {
  it('guarda e lê de volta', () => {
    const store = memoryStore()
    expect(loadLivingRosary(store)).toBeNull()
    const named = namePlace(GROUP, 7, '  Ana  Clara ')
    persistLivingRosary(named, store)
    expect(loadLivingRosary(store)).toEqual(named)
    expect(named.nomes[6]).toBe('Ana Clara')
  })

  it('quem entra por convite só cuida do seu mistério', () => {
    const joined = joinGroup('Crisma 2027', 12)
    expect(joined).toMatchObject({ grupo: 'Crisma 2027', lugar: 12, organiza: false })
    expect(emptyPlaces(joined)).toHaveLength(19)
  })

  it('sabe os lugares vagos e não conta o da própria pessoa', () => {
    expect(emptyPlaces(GROUP)).not.toContain(3)
    expect(emptyPlaces(namePlace(GROUP, 7, 'Ana'))).not.toContain(7)
  })

  it('lembra só se rezou hoje, sem contar dias', () => {
    const prayed = markPrayed(GROUP, '2027-01-08')
    expect(isPrayedOn(prayed, '2027-01-08')).toBe(true)
    expect(isPrayedOn(prayed, '2027-01-09')).toBe(false)
    expect(Object.keys(prayed).sort()).toEqual(['grupo', 'hora', 'lugar', 'nomes', 'organiza', 'rezadoEm'])
  })

  it('trocar de mistério libera o antigo e tira o nome de quem estava no novo', () => {
    const moved = takePlace(namePlace(GROUP, 7, 'Ana'), 7)
    expect(moved.lugar).toBe(7)
    expect(moved.nomes[6]).toBe('')
    expect(emptyPlaces(moved)).toContain(3)
  })

  it('recusa dado estragado e corta nome comprido', () => {
    expect(parseLivingRosary({ grupo: 'x', lugar: 21 })).toBeNull()
    expect(parseLivingRosary({ grupo: 'x', lugar: 1.5 })).toBeNull()
    expect(parseLivingRosary('x')).toBeNull()
    expect(parseLivingRosary({ grupo: 'a'.repeat(200), lugar: 1, nomes: ['x', 3] })).toMatchObject({ lugar: 1, organiza: false })
    expect(parseLivingRosary({ grupo: 'a'.repeat(200), lugar: 1 })?.grupo).toHaveLength(NAME_MAX)
  })

  it('guarda a hora do lembrete e aceita desligar', () => {
    expect(setDecadeHour(GROUP, '18:30').hora).toBe('18:30')
    expect(setDecadeHour(setDecadeHour(GROUP, '18:30'), '').hora).toBe('')
    expect(setDecadeHour(GROUP, '25:00').hora).toBe('')
    expect(parseLivingRosary({ lugar: 1, hora: 'x' })?.hora).toBe('')
  })

  it('oferece o próximo lugar vago depois do último preenchido, e nenhum com o grupo completo', () => {
    expect(nextEmptyPlace(startGroup('x', 1))).toBe(2)
    const full = Array.from({ length: 20 }, (_, index) => index + 1).reduce((group, lugar) => namePlace(group, lugar, 'Ana'), startGroup('x', 1))
    expect(nextEmptyPlace(full)).toBeUndefined()
  })

  it('aceitar convite do próprio grupo não apaga os nomes de quem organiza', () => {
    const mine = namePlace(GROUP, 7, 'Ana')
    expect(acceptPlace(mine, { grupo: 'Crisma 2027', lugar: 7 })).toBe(mine)
  })

  it('aceitar outro grupo troca o lugar e mantém só a hora do lembrete', () => {
    const mine = markPrayed(setDecadeHour(GROUP, '20:00'), '2027-01-08')
    expect(acceptPlace(mine, { grupo: 'Família', lugar: 9 })).toEqual({ ...joinGroup('Família', 9), hora: '20:00' })
    expect(acceptPlace(null, { grupo: 'Família', lugar: 9 })).toEqual(joinGroup('Família', 9))
  })
})
