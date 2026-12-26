import { describe, expect, it } from 'vitest'
import { loadBook } from '../bible/text'
import { copyProblems } from '../text/copyCheck'
import { excerptOf, spelledTerms } from '../search/textSearch'
import { findParagraphs, findThemes, loadReadyCatechism } from './find'
import { CATECHISM_NOTES } from './notes'
import { rangeLabel, sectionNeighbors, sectionOf, SECTIONS, sectionsOf, sectionTitle } from './outline'
import { plainWordsFor } from './plainWords'
import { passageLabel, passagePlace, passageVerses } from './passages'
import { headingsOf, loadUnitText, loadWholeText, markNumbers, splitMarks, withoutMarks } from './text'
import { LAST_PARAGRAPH, paragraphOf, partOf, PARTS, unitOf, UNITS } from './units'

const paragraphs = await loadWholeText()
const paragraph = (number: number) => paragraphs[number - 1]
const ready = await loadReadyCatechism()
const NOT_IN_CHURCH_EDITION = ['At 8,37']

describe('texto do Catecismo', () => {
  it('dá os subtítulos de uma parte longa, sem o número das notas', () => {
    const headings = headingsOf(paragraphs.slice(2257, 2283))
    expect(headings.map(({ title }) => title)).toEqual(['Testemunho da história sagrada', 'A legítima defesa', 'O homicídio voluntário', 'O aborto', 'A eutanásia', 'O suicídio'])
    expect(headings[1].n).toBe(2263)
    expect(headingsOf(paragraphs).filter(({ title }) => /\(\d+\)/.test(title))).toEqual([])
  })

  it('traz os 2.865 parágrafos, na ordem, nenhum vazio', () => {
    expect(paragraphs.map(({ n }) => n)).toEqual(Array.from({ length: LAST_PARAGRAPH }, (_, index) => index + 1))
    expect(paragraphs.filter((item) => !/[a-zà-ú]{2}/i.test(withoutMarks(item))).map(({ n }) => n)).toEqual([])
  })

  it('guarda cada tema no arquivo do seu primeiro parágrafo', async () => {
    for (const { from, to } of UNITS) {
      const text = await loadUnitText(String(from))
      expect([text[0].n, text.at(-1)?.n]).toEqual([from, to])
    }
    await expect(loadUnitText('2')).rejects.toThrow('Tema sem texto')
  })

  it('cada passagem citada existe na Bíblia do app, também com os Salmos no número da Vulgata', async () => {
    const books = new Map(await Promise.all([...new Set(paragraphs.flatMap(({ biblia = [] }) => biblia.map(({ l }) => l)))].map(async (id) => [id, await loadBook(id)] as const)))
    const missing = paragraphs.flatMap(({ n, biblia = [] }) =>
      biblia.filter((passage) => {
        const text = books.get(passage.l) ?? []
        const { verses, isWhole } = passageVerses(text, passage)
        return !text[passage.r[0][0] - 1] || (isWhole && verses.length === 0)
      }).map(({ l, p }) => `${n} ${l} ${p}`),
    )
    expect(missing.filter((place) => !NOT_IN_CHURCH_EDITION.some((known) => place.includes(known)))).toEqual([])
  })

  it('separa o sinal da nota do resto da frase, sem confundir com um ano', () => {
    const marks = markNumbers(paragraph(1324))
    expect(splitMarks(paragraph(1324).texto[0][1], marks).filter(({ isMark }) => isMark).map(({ text }) => text)).toEqual(['146', '147'])
    expect(splitMarks('Em 1992 (12) e (45)', new Set([12])).map(({ text, isMark }) => (isMark ? `[${text}]` : text)).join('')).toBe('Em 1992[12] e (45)')
    expect(withoutMarks(paragraph(1324))).toMatch(/^A Eucaristia é «fonte e cume de toda a vida cristã»\. /)
  })
})

describe('temas e partes do Catecismo', () => {
  it('são 91 temas em quatro partes, sem buraco entre um e outro', () => {
    expect(UNITS).toHaveLength(91)
    expect(PARTS.map(({ label }) => label)).toEqual(['Crer', 'Celebrar', 'Viver', 'Rezar'])
    UNITS.slice(1).forEach(({ from }, index) => expect(from).toBe(UNITS[index].to + 1))
    expect([partOf(1).id, partOf(1065).id, partOf(1066).id, partOf(1691).id, partOf(2558).id]).toEqual(['credo', 'credo', 'sacramentos', 'vida', 'oracao'])
  })

  it('cada parágrafo cai numa seção curta do seu tema', () => {
    expect(SECTIONS[0].from).toBe(1)
    expect(SECTIONS.at(-1)?.to).toBe(LAST_PARAGRAPH)
    expect(UNITS.flatMap((unit) => sectionsOf(unit))).toEqual(SECTIONS)
    expect(SECTIONS.filter(({ title }) => /[«A-ZÀ-Ú]{6}|\(\d/.test(title)).map(({ title }) => title)).toEqual([])
    expect(sectionTitle(sectionOf(1325))).toBe('A Eucaristia – fonte e cume da vida eclesial')
    expect(sectionTitle(sectionOf(2100))).toBe('«Só a Ele prestarás culto»')
    expect(sectionTitle(sectionOf(2053))).toBe('Os dez mandamentos')
    expect(unitOf(1467).title).toBe('A Confissão')
    expect(rangeLabel(sectionOf(1256))).toBe('n. 1256')
  })

  it('a seção seguinte passa de um tema para o outro', () => {
    expect(sectionNeighbors(sectionOf(1)).previous).toBeUndefined()
    expect(sectionNeighbors(sectionOf(1419)).next?.from).toBe(1420)
    expect(sectionNeighbors(sectionOf(LAST_PARAGRAPH)).next).toBeUndefined()
  })

  it('só aceita número que existe', () => {
    expect(['1', '2865', '0', '2866', '', 'x', '12a', '1.5'].map(paragraphOf)).toEqual([1, 2865, undefined, undefined, undefined, undefined, undefined, undefined])
  })

  it('os nomes e as frases seguem o jeito de escrever do app', () => {
    expect(UNITS.flatMap(({ title, line }) => [...copyProblems(title, { min: 4, max: 40 }), ...copyProblems(line, { min: 15, max: 70 })])).toEqual([])
    expect(Object.values(CATECHISM_NOTES).flatMap((text) => copyProblems(text, { min: 10, max: 140 }))).toEqual([])
  })
})

describe('passagens citadas', () => {
  const text = [[{ label: '1', text: 'um' }, { label: '2-4', text: 'dois a quatro' }, { label: '5', text: 'cinco' }], [{ label: '1', text: 'outro' }]]

  it('mostra os versículos pedidos, também quando a edição junta vários', () => {
    expect(passageVerses(text, { l: 'X', p: '1,3', r: [[1, 3, 1, 3]] }).verses.map(({ label }) => label)).toEqual(['2-4'])
    expect(passageVerses(text, { l: 'X', p: '', r: [[1, 5, 2, 1]] }).verses.map(({ text: words }) => words)).toEqual(['cinco', 'outro'])
  })

  it('capítulo inteiro não vira citação', () => {
    expect(passageVerses(text, { l: 'X', p: '1', r: [[1, 0, 1, 0]] })).toEqual({ verses: [], isWhole: false })
  })

  it('o salmo diz o número daqui quando é outro', () => {
    expect(passageLabel({ l: 'Sl', p: '130,1', r: [[129, 1, 129, 1]] })).toBe('Salmo 130,1 (aqui, Salmo 129)')
    expect(passageLabel({ l: 'Sl', p: '8,2', r: [[8, 2, 8, 2]] })).toBe('Salmo 8,2')
    expect(passagePlace({ l: 'Jo', p: '6', r: [[6, 0, 6, 0]] })).toEqual({ id: 'Jo 6', verse: undefined })
  })
})

describe('procurar no Catecismo', () => {
  const numbers = (query: string) => findParagraphs(query, ready).map(({ number }) => number)

  it('acha a palavra no texto escrito em Portugal, digitada como no Brasil', () => {
    expect(numbers('horóscopo')).toEqual([2116])
    expect(numbers('batismo crianças')).toContain(1250)
    expect(numbers('ação de graças')).toContain(1360)
    expect(findParagraphs('', ready)).toEqual([])
    expect(findParagraphs('xyzw', ready)).toEqual([])
  })

  it('mostra um trecho curto com a palavra marcada', () => {
    const [{ text: whole }] = findParagraphs('horóscopos', ready)
    const excerpt = excerptOf(whole, spelledTerms('horóscopos'))
    expect(excerpt.filter(({ isHit }) => isHit).map(({ text }) => text)).toEqual(['horóscopos'])
    expect(excerpt.map(({ text }) => text).join('').length).toBeLessThan(180)
  })

  it('acha o tema pelo nome', () => {
    expect(findThemes('confissão').units[0].title).toBe('A Confissão')
    expect(findThemes('purgatório').units[0].from).toBe(1020)
    expect(findThemes('indulgências').sections[0].from).toBe(1471)
  })
})

describe('em palavras simples', () => {
  it('leva da parte do Catecismo à pergunta que a explica', () => {
    const titles = (number: number) => plainWordsFor(sectionOf(number)).map(({ title }) => title)
    expect(titles(1373)[0]).toBe('Aquele pão é Jesus mesmo?')
    expect(titles(1467)).toContain('Sigilo da Confissão')
    expect(SECTIONS.filter((section) => plainWordsFor(section).length > 0).length).toBeGreaterThan(80)
  })
})
