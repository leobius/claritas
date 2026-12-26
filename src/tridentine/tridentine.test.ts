import { describe, expect, it } from 'vitest'
import { copyProblems } from '../text/copyCheck'
import { TRIDENTINE_ART } from './art'
import { DIALOGUES } from './dialogos'
import { TRIDENTINE_PARTS } from './missa'
import { REASONS } from './razoes'
import { riteAt, RITES } from './rites'
import { TOPICS } from './temas'

const EMOJI = /\p{Extended_Pictographic}/u
const FILES = new Set(Object.keys(import.meta.glob('/public/imagens/**/*.{jpg,webp}')).map((path) => path.replace('/public', '')))

describe('seção tridentina', () => {
  it('as partes da Missa têm ids únicos e textos completos', () => {
    const ids = TRIDENTINE_PARTS.map((part) => part.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const part of TRIDENTINE_PARTS) {
      expect(part.oQueAcontece.length).toBeGreaterThan(60)
    }
  })

  it('segue a ordem do rito: pé do altar, Evangelho, consagração, último Evangelho', () => {
    const index = (id: string) => TRIDENTINE_PARTS.findIndex((part) => part.id === id)
    expect(index('tr-iudica')).toBeLessThan(index('tr-evangelho'))
    expect(index('tr-evangelho')).toBeLessThan(index('tr-consagracao'))
    expect(index('tr-consagracao')).toBeLessThan(index('tr-comunhao'))
    expect(index('tr-comunhao')).toBeLessThan(index('tr-ultimo-evangelho'))
  })

  it('sem emoji, com Igreja e Missa em maiúscula', () => {
    const text = TRIDENTINE_PARTS.flatMap((part) => [part.nome, part.oQueAcontece])
      .join(' ')
      .replace(/Ite, missa est/g, '')
    expect(text).not.toMatch(EMOJI)
    expect(text).not.toMatch(/\bigreja\b|\bmissa\b/)
  })

  it('cada rito tem a sua pintura e reúne as suas partes, sem deixar nenhuma de fora', () => {
    expect(RITES.map(({ nome }) => nome)).toEqual([...new Set(TRIDENTINE_PARTS.map(({ rito }) => rito))])
    expect(RITES.flatMap(({ partes }) => partes)).toEqual(TRIDENTINE_PARTS)
    TRIDENTINE_PARTS.forEach(({ rito }, index) => expect(riteAt(index).nome).toBe(rito))
  })

  it('todo diálogo pertence a uma parte e traz latim e português', () => {
    const ids = new Set(TRIDENTINE_PARTS.map(({ id }) => id))
    for (const [id, speeches] of Object.entries(DIALOGUES)) {
      expect(ids.has(id), id).toBe(true)
      for (const { latim, portugues } of speeches) {
        expect(latim, id).toMatch(/[.!]$/)
        expect(portugues, id).toMatch(/[.!]$/)
        expect(latim, id).not.toBe(portugues)
      }
    }
  })

  it('as razões e os assuntos seguem as regras de escrita', () => {
    const problems = [
      ...REASONS.flatMap(({ titulo, texto }) => [...copyProblems(titulo, { max: 44 }), ...copyProblems(texto, { max: 260 })]),
      ...TOPICS.flatMap(({ titulo, chamada, marcos = [], blocos }) => [
        ...copyProblems(titulo, { max: 40 }),
        ...copyProblems(chamada, { max: 70 }),
        ...marcos.flatMap(({ quando, texto }) => [...copyProblems(quando, { max: 34 }), ...copyProblems(texto, { max: 200 })]),
        ...blocos.flatMap((block) => [...(block.titulo ? copyProblems(block.titulo, { max: 44 }) : []), ...block.texto.flatMap((text) => copyProblems(text, { max: 460 }))]),
      ]),
    ]
    expect(problems).toEqual([])
  })

  it('toda pintura existe, é livre e diz de onde veio', () => {
    for (const { arquivo, autor, licenca, fonte } of [...Object.values(TRIDENTINE_ART), ...REASONS.map(({ arte }) => arte)]) {
      expect(FILES.has(arquivo), arquivo).toBe(true)
      expect(licenca, arquivo).toMatch(/^(Domínio público|CC0|CC BY(-SA)? \d\.\d)$/)
      if (licenca.startsWith('CC BY')) expect(autor, arquivo).toMatch(/foto de /i)
      expect(fonte, arquivo).toMatch(/^https:\/\//)
    }
  })
})
