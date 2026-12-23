import { describe, expect, it } from 'vitest'
import { addMassTime, chooseChurch, loadParish, MASS_TIMES_MAX, mergeParish, nameParish, NO_PARISH, PARISH_NAME_MAX, parseParish, persistParish, removeMassTime, setCover, setReminder, writeParishNotes, type ChurchPlace, type Parish } from './parish'
import { memoryStore } from './store'

const SUNDAY = { dia: 0, hora: '19:00' }
const SATURDAY = { dia: 6, hora: '17:30' }
const CHURCH: ChurchPlace = { id: 'a1', nome: 'São José', endereco: 'Rua A, 1', cidade: 'Aparecida', uf: 'SP', lat: -22.8, lon: -45.2, telefone: '1231041000' }
const MINE: Parish = { nome: 'São José', missas: [SUNDAY], lembrar: true, anotacoes: 'Confissão na sexta', lugar: CHURCH, capa: 2 }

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
    expect(removeMassTime(MINE, SUNDAY)).toEqual({ ...MINE, missas: [], lembrar: false })
    expect(setReminder(NO_PARISH, true).lembrar).toBe(false)
  })

  it('ignora o que veio estragado', () => {
    expect(parseParish('x')).toEqual(NO_PARISH)
    expect(parseParish({ nome: '   ' })).toEqual(NO_PARISH)
    expect(parseParish({ nome: 'São José', missas: [SUNDAY, { dia: 9, hora: '19:00' }, null], lembrar: 'sim', lugar: { id: 3 }, capa: 'x' })).toEqual({ nome: 'São José', missas: [SUNDAY], lembrar: false, anotacoes: '' })
  })

  it('ao trazer a cópia, vale a deste aparelho; a trazida chega com o lembrete desligado', () => {
    const other = { ...MINE, nome: 'Santa Rita' }
    expect(mergeParish(MINE, other)).toBe(MINE)
    expect(mergeParish(NO_PARISH, other)).toEqual({ ...other, lembrar: false, capa: undefined })
  })

  it('escolher uma Igreja traz nome e endereço, e guarda o que já foi escrito', () => {
    const typed = addMassTime(nameParish(NO_PARISH, 'Sao Jose'), SUNDAY)
    expect(chooseChurch(typed, CHURCH)).toMatchObject({ nome: 'São José', lugar: CHURCH, missas: [SUNDAY] })
    const moved = chooseChurch(MINE, { ...CHURCH, id: 'b2', nome: 'Santa Rita' })
    expect(moved).toMatchObject({ nome: 'Santa Rita', missas: [], lembrar: false, anotacoes: 'Confissão na sexta', capa: 2 })
  })

  it('escrever o nome à mão solta o endereço', () => {
    expect(nameParish(MINE, 'Capela da roça').lugar).toBeUndefined()
  })

  it('guarda anotações e capa', () => {
    expect(writeParishNotes(MINE, 'a'.repeat(9000)).anotacoes).toHaveLength(4000)
    expect(setCover(MINE, 5).capa).toBe(5)
  })
})
