import { describe, expect, it } from 'vitest'
import { appendToNote, deleteNote, loadNotes, noteFor, parseNotes, pastNotes, persistNotes, searchNotes, updateNote } from './notes'
import { memoryStore } from './store'

const NOW = new Date('2026-12-13T12:00:00Z')

describe('caderno da Missa', () => {
  it('devolve nota vazia para uma data sem anotação', () => {
    expect(noteFor({}, '2026-12-13')).toMatchObject({ date: '2026-12-13', antes: '', durante: '', depois: '' })
  })

  it('atualiza um campo sem alterar o caderno original', () => {
    const book = updateNote({}, '2026-12-13', 'durante', 'Gaudete', NOW)
    expect(noteFor(book, '2026-12-13')).toMatchObject({ durante: 'Gaudete', updatedAt: NOW.toISOString() })
    const next = updateNote(book, '2026-12-13', 'depois', 'Visitar a avó', NOW)
    expect(noteFor(next, '2026-12-13').durante).toBe('Gaudete')
    expect(noteFor(book, '2026-12-13').depois).toBe('')
  })

  it('acrescenta ao que já estava escrito, sem apagar nada', () => {
    const book = updateNote({}, '2026-12-31', 'depois', 'Homilia curta', NOW)
    const added = appendToNote(book, '2026-12-31', 'depois', 'Graças de 2026', NOW)
    expect(noteFor(added, '2026-12-31').depois).toBe('Homilia curta\n\nGraças de 2026')
    expect(noteFor(appendToNote({}, '2026-12-31', 'depois', 'Primeira', NOW), '2026-12-31').depois).toBe('Primeira')
  })

  it('remove a data quando todos os campos ficam vazios', () => {
    const book = updateNote({}, '2026-12-13', 'antes', 'x', NOW)
    expect(updateNote(book, '2026-12-13', 'antes', '  ', NOW)).toEqual({})
  })

  it('valida o que vem do armazenamento', () => {
    const book = parseNotes({
      '2026-12-06': { antes: 'a', durante: 3 },
      'ontem': { antes: 'x' },
      '2026-12-07': 'texto',
      '2026-12-08': { antes: '' },
    })
    expect(Object.keys(book)).toEqual(['2026-12-06'])
    expect(book['2026-12-06'].durante).toBe('')
    expect(parseNotes(null)).toEqual({})
  })

  it('lista as anotações da mais recente para a mais antiga', () => {
    const book = updateNote(updateNote({}, '2026-11-29', 'antes', 'a', NOW), '2026-12-06', 'antes', 'b', NOW)
    expect(pastNotes(book).map((n) => n.date)).toEqual(['2026-12-06', '2026-11-29'])
  })

  it('salva e carrega do armazenamento', () => {
    const store = memoryStore()
    const book = updateNote({}, '2026-12-13', 'antes', 'Confessar', NOW)
    persistNotes(book, store)
    expect(loadNotes(store)).toEqual(book)
  })

  it('apaga uma data sem mexer nas outras', () => {
    const book = updateNote(updateNote({}, '2026-12-06', 'antes', 'a', NOW), '2026-12-13', 'antes', 'b', NOW)
    expect(Object.keys(deleteNote(book, '2026-12-06'))).toEqual(['2026-12-13'])
    expect(Object.keys(book)).toHaveLength(2)
  })

  it('busca no texto e na data, sem acentos', () => {
    const book = updateNote(updateNote({}, '2026-12-06', 'durante', 'Homilia sobre João Batista', NOW), '2026-12-13', 'depois', 'Visitar a avó', NOW)
    const notes = pastNotes(book)
    expect(searchNotes(notes, 'joao').map((n) => n.date)).toEqual(['2026-12-06'])
    expect(searchNotes(notes, 'AVO').map((n) => n.date)).toEqual(['2026-12-13'])
    expect(searchNotes(notes, 'domingo', (d) => (d === '2026-12-13' ? 'Domingo, 13 de dezembro' : d))).toHaveLength(1)
    expect(searchNotes(notes, '  ')).toHaveLength(2)
  })
})
