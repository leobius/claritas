import { describe, expect, it } from 'vitest'
import { addMassTime, loadParish, MASS_TIMES_MAX, mergeParish, nameParish, NO_PARISH, PARISH_NAME_MAX, parseParish, persistParish, removeMassTime, setReminder, type Parish } from './parish'
import { memoryStore } from './store'

const SUNDAY = { dia: 0, hora: '19:00' }
const SATURDAY = { dia: 6, hora: '17:30' }
const MINE: Parish = { nome: 'São José', missas: [SUNDAY], lembrar: true }

describe('minha paróquia', () => {
  it('guarda e lê de volta', () => {
    const store = memoryStore()
    persistParish(MINE, store)
    expect(loadParish(store)).toEqual(MINE)
    expect(loadParish(memoryStore())).toEqual(NO_PARISH)
  })

  it('limpa o nome e limita o tamanho', () => {
    expect(nameParish(NO_PARISH, '  São José  ').nome).toBe('São José')
    expect(nameParish(NO_PARISH, 'a'.repeat(200)).nome).toHaveLength(PARISH_NAME_MAX)
  })

  it('põe as Missas em ordem, sem repetir e com um limite', () => {
    const two = addMassTime(addMassTime(addMassTime(NO_PARISH, SATURDAY), SUNDAY), SUNDAY)
    expect(two.missas).toEqual([SUNDAY, SATURDAY])
    const many = Array.from({ length: 10 }, (_, i) => ({ dia: 0, hora: `1${i}:00` })).reduce(addMassTime, NO_PARISH)
    expect(many.missas).toHaveLength(MASS_TIMES_MAX)
  })

  it('recusa dia ou hora que não existem', () => {
    expect(addMassTime(NO_PARISH, { dia: 7, hora: '19:00' })).toBe(NO_PARISH)
    expect(addMassTime(NO_PARISH, { dia: 0, hora: '24:00' })).toBe(NO_PARISH)
    expect(addMassTime(NO_PARISH, { dia: 0, hora: '' })).toBe(NO_PARISH)
  })

  it('sem nenhuma Missa não há lembrete', () => {
    expect(removeMassTime(MINE, SUNDAY)).toEqual({ nome: 'São José', missas: [], lembrar: false })
    expect(setReminder(NO_PARISH, true).lembrar).toBe(false)
  })

  it('ignora o que veio estragado', () => {
    expect(parseParish('x')).toEqual(NO_PARISH)
    expect(parseParish({ nome: '   ' })).toEqual(NO_PARISH)
    expect(parseParish({ nome: 'São José', missas: [SUNDAY, { dia: 9, hora: '19:00' }, null], lembrar: 'sim' })).toEqual({ nome: 'São José', missas: [SUNDAY], lembrar: false })
  })

  it('ao trazer a cópia, vale a deste aparelho; a trazida chega com o lembrete desligado', () => {
    const other = { ...MINE, nome: 'Santa Rita' }
    expect(mergeParish(MINE, other)).toBe(MINE)
    expect(mergeParish(NO_PARISH, other)).toEqual({ ...other, lembrar: false })
  })
})
