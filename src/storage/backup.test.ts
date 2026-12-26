import { describe, expect, it } from 'vitest'
import { DEFAULT_ROUTINE, loadRoutine, persistRoutine, setMomentHour, switchMoment } from './routine'
import { backupFileName, createBackup, mergeNotes, mergePreferences, restoreBackup } from './backup'
import { addAppointment, loadAppointments, persistAppointments } from './appointments'
import { loadBibleStop, persistBibleStop } from './bibleStop'
import { loadCatechismStop, persistCatechismStop } from './catechismStop'
import { loadLivingRosary, namePlace, persistLivingRosary, setDecadeHour, startGroup } from './livingRosary'
import { loadMet, meetSaint, persistMet } from './encounters'
import { loadMemories, persistMemories } from './memories'
import { loadNotes, persistNotes, updateNote } from './notes'
import { loadParish, persistParish } from './parish'
import { loadPreferences, savePreferences, setName, DEFAULT_PREFERENCES } from './preferences'
import { loadSaved, persistSaved, toggleSaved } from './saved'
import { memoryStore, type KeyValueStore } from './store'

const EARLY = new Date('2027-01-01T10:00:00Z')
const LATE = new Date('2027-01-02T10:00:00Z')

function filledStore(): KeyValueStore {
  const store = memoryStore()
  persistNotes(updateNote({}, '2027-01-03', 'antes', 'Pela minha família', EARLY), store)
  persistSaved(toggleSaved([], 'oracao', 'angelus', EARLY), store)
  savePreferences(setName(DEFAULT_PREFERENCES, 'Teresa'), store)
  persistParish({ nome: 'São José', missas: [{ dia: 0, hora: '19:00' }], lembrar: true, anotacoes: '' }, store)
  return store
}

describe('cópia das anotações', () => {
  it('leva caderno, salvos e preferências para um aparelho vazio', () => {
    const target = memoryStore()
    const result = restoreBackup(createBackup(filledStore()), target)
    expect(result).toEqual({ ok: true, notes: 1 })
    expect(loadNotes(target)['2027-01-03'].antes).toBe('Pela minha família')
    expect(loadSaved(target).map((item) => item.id)).toEqual(['angelus'])
    expect(loadPreferences(target)).toMatchObject({ name: 'Teresa', onboardingSeen: true })
    expect(loadParish(target)).toEqual({ nome: 'São José', missas: [{ dia: 0, hora: '19:00' }], lembrar: false, anotacoes: '' })
  })

  it('leva o Rosário Vivo e os combinados, sem ligar o lembrete no aparelho novo', () => {
    const source = filledStore()
    const group = namePlace(startGroup('Crisma', 3), 4, 'Ana')
    persistLivingRosary(setDecadeHour(group, '20:00'), source)
    persistAppointments(addAppointment([], { tipo: 'terco', dia: '2027-01-08', hora: '21:00', com: 'Ana', lugar: '' }), source)
    const target = memoryStore()
    restoreBackup(createBackup(source), target)
    restoreBackup(createBackup(source), target)
    expect(loadLivingRosary(target)).toEqual(group)
    expect(loadAppointments(target)).toHaveLength(1)
  })

  it('não troca o grupo do Rosário Vivo que já está no aparelho', () => {
    const source = filledStore()
    persistLivingRosary(startGroup('Outro', 9), source)
    const target = memoryStore()
    persistLivingRosary(startGroup('Meu', 3), target)
    restoreBackup(createBackup(source), target)
    expect(loadLivingRosary(target)?.grupo).toBe('Meu')
  })

  it('junta os dois textos quando o mesmo dia foi escrito em dois aparelhos', () => {
    const older = updateNote({}, '2027-01-03', 'antes', 'antiga', EARLY)
    const newer = updateNote(updateNote({}, '2027-01-03', 'antes', 'nova', LATE), '2027-01-03', 'depois', 'Homilia', LATE)
    for (const merged of [mergeNotes(newer, older), mergeNotes(older, newer)]) {
      expect(merged['2027-01-03']).toMatchObject({ antes: 'antiga\n\nnova', depois: 'Homilia', updatedAt: LATE.toISOString() })
      expect(mergeNotes(merged, older)).toEqual(merged)
      expect(mergeNotes(merged, newer)).toEqual(merged)
    }
  })

  it('não troca o que a pessoa já escolheu neste aparelho nem repete avisos vistos', () => {
    const current = { ...DEFAULT_PREFERENCES, name: 'Inês', noticesSeen: ['natal:2026:ceia'], toursSeen: ['hoje'] }
    const incoming = { ...DEFAULT_PREFERENCES, name: 'Teresa', devotionId: 'santa-luzia', noticesSeen: ['natal:2026:natal'], textSize: 'grande' as const, prayerLanguage: 'latim' as const }
    expect(mergePreferences(current, incoming)).toMatchObject({
      name: 'Inês',
      devotionId: 'santa-luzia',
      textSize: 'grande',
      prayerLanguage: 'latim',
      rosaryLanguage: 'portugues',
      toursSeen: ['hoje'],
      noticesSeen: ['natal:2026:ceia', 'natal:2026:natal'],
    })
  })

  it('não perde o que já está no aparelho', () => {
    const target = memoryStore()
    persistNotes(updateNote({}, '2027-02-07', 'depois', 'Rezar mais', LATE), target)
    restoreBackup(createBackup(filledStore()), target)
    expect(Object.keys(loadNotes(target)).toSorted()).toEqual(['2027-01-03', '2027-02-07'])
  })

  it('leva os santos conhecidos e mantém o primeiro dia de cada um', () => {
    const source = filledStore()
    persistMet(meetSaint(meetSaint([], 'santa-rita', '2026-12-22'), 'sao-bento', '2026-12-23'), source)
    const target = memoryStore()
    persistMet(meetSaint([], 'santa-rita', '2027-01-10'), target)
    restoreBackup(createBackup(source), target)
    expect(loadMet(target)).toEqual([
      { id: 'santa-rita', on: '2026-12-22' },
      { id: 'sao-bento', on: '2026-12-23' },
    ])
  })

  it('leva os horários de oração, com os lembretes desligados no aparelho novo', () => {
    const source = memoryStore()
    persistRoutine(setMomentHour(switchMoment(DEFAULT_ROUTINE, 'noite', true), 'noite', '22:40'), source)
    const target = memoryStore()
    restoreBackup(createBackup(source), target)
    expect(loadRoutine(target).momentos.noite).toMatchObject({ ligado: false, hora: '22:40' })
  })

  it('recusa cópia de uma versão mais nova, sem mexer em nada', () => {
    const target = filledStore()
    const before = createBackup(target, EARLY)
    const newer = JSON.stringify({ ...JSON.parse(createBackup(filledStore(), LATE)), versao: 2 })
    expect(restoreBackup(newer, target)).toEqual({ ok: false, reason: 'versao-nova' })
    expect(createBackup(target, EARLY)).toBe(before)
  })

  it('recusa arquivo que não é cópia da Claritas, sem mexer em nada', () => {
    const target = filledStore()
    const before = createBackup(target, EARLY)
    for (const text of ['', 'texto', '{}', '[]', '{"app":"outro","caderno":{}}', '{"app":"claritas"}']) {
      expect(restoreBackup(text, target)).toEqual({ ok: false, reason: 'invalido' })
    }
    expect(createBackup(target, EARLY)).toBe(before)
  })

  it('avisa quando o aparelho não aceita a gravação', () => {
    const full: KeyValueStore = {
      getItem: () => null,
      removeItem: () => undefined,
      setItem: () => {
        throw new Error('cheio')
      },
    }
    expect(restoreBackup(createBackup(filledStore()), full)).toEqual({ ok: false, reason: 'sem-espaco' })
  })

  it('leva onde a leitura da Bíblia e do Catecismo parou, sem trocar a deste aparelho', () => {
    const source = memoryStore()
    persistBibleStop({ book: 'Lc', chapter: 15, verse: 11 }, source)
    persistCatechismStop(1324, source)
    const empty = memoryStore()
    restoreBackup(createBackup(source), empty)
    expect(loadBibleStop(empty)).toEqual({ book: 'Lc', chapter: 15, verse: 11 })
    expect(loadCatechismStop(empty)).toBe(1324)

    const reading = memoryStore()
    persistBibleStop({ book: 'Jo', chapter: 3 }, reading)
    restoreBackup(createBackup(source), reading)
    expect(loadBibleStop(reading)).toEqual({ book: 'Jo', chapter: 3 })
    expect(loadCatechismStop(reading)).toBe(1324)
  })

  it('leva as passagens e os parágrafos salvos', () => {
    const source = memoryStore()
    persistSaved(toggleSaved(toggleSaved([], 'passagem', 'Jo 3,16-17', EARLY), 'catecismo', '1324', LATE), source)
    const target = memoryStore()
    restoreBackup(createBackup(source), target)
    expect(loadSaved(target).map(({ type, id }) => `${type}:${id}`).toSorted()).toEqual(['catecismo:1324', 'passagem:Jo 3,16-17'])
  })

  it('dá ao arquivo o nome com a data', () => {
    expect(backupFileName(EARLY)).toBe('claritas-copia-2027-01-01.json')
  })

  it('leva o que os avós contaram e o texto danificado, sem perder o que já está no aparelho', () => {
    const source = memoryStore({ 'missario:salvos': '[quebrado' })
    persistMemories({ angelus: 'O sino tocava às seis.' }, source)
    const target = memoryStore()
    persistMemories({ promessa: 'A pé até a gruta.' }, target)
    const copy = createBackup(source)
    expect(restoreBackup(copy, target).ok).toBe(true)
    expect(loadMemories(target)).toEqual({ angelus: 'O sino tocava às seis.', promessa: 'A pé até a gruta.' })
    loadSaved(source)
    expect(JSON.parse(createBackup(source)).danificado).toEqual({ salvos: '[quebrado' })
  })

  it('não leva as pessoas por quem se reza nem a conta, mesmo quando se estragam', () => {
    const source = memoryStore({ 'missario:danificado': JSON.stringify({ pessoas: '[{"nome":"Davi"', conta: '{"email":"a@b.c"', salvos: '[quebrado' }) })
    expect(JSON.parse(createBackup(source)).danificado).toEqual({ salvos: '[quebrado' })
    expect(createBackup(memoryStore({ 'missario:danificado': JSON.stringify({ pessoas: '[{"nome":"Davi"' }) }))).not.toContain('Davi')
  })
})
