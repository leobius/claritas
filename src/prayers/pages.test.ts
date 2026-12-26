import { describe, expect, it } from 'vitest'
import { focusOf, lightOf } from '../content/artLight'
import { SPECIALS } from '../specials'
import { copyProblems } from '../text/copyCheck'
import { PRAYERS } from '.'
import { GUIDED_PRAYERS } from './data/guiadas'
import { guidedPage, prayerPage } from './pages'

const FILES = new Set(Object.keys(import.meta.glob('/public/imagens/{oracoes,novenas}/*.webp')))
const SINGLE = PRAYERS.filter(({ categoria }) => categoria !== 'novenas')
const PAGES = SINGLE.map((prayer) => ({ id: prayer.id, page: prayerPage(prayer) }))

describe('a página de cada oração', () => {
  it('tem nome, rótulo curto e uma frase de abertura', () => {
    for (const { id, page } of PAGES) {
      expect(page, id).toBeDefined()
      if (!page) continue
      expect(copyProblems(page.nome, { min: 5, max: 36 }), id).toEqual([])
      expect(copyProblems(page.rotulo, { min: 5, max: 32 }), id).toEqual([])
      expect(copyProblems(page.gancho, { min: 20, max: 90 }), id).toEqual([])
      expect(page.cor, id).toMatch(/^#[0-9a-f]{6}$/)
    }
  })

  it('tem uma pintura só sua, com crédito, foco e luz próprios', () => {
    const files = PAGES.map(({ page }) => page?.art.arquivo ?? '')
    expect(new Set(files).size).toBe(files.length)
    const plain = lightOf(undefined)
    for (const { id, page } of PAGES) {
      if (!page) continue
      expect(FILES.has(`/public${page.art.arquivo}`), id).toBe(true)
      expect(page.art.fonte, id).toMatch(/^https:\/\//)
      expect(page.art.licenca.trim(), id).not.toBe('')
      expect(focusOf(page.art), id).toMatch(/^\d{1,3}% \d{1,3}%$/)
      expect(lightOf(page.art), id).not.toEqual(plain)
    }
  })

  it('separa o número e o nome do salmo', () => {
    const psalm = PRAYERS.find(({ id }) => id === 'salmo-120')
    expect(psalm && prayerPage(psalm)).toMatchObject({ rotulo: 'Salmo 120 (121)', nome: 'Levantei os meus olhos aos montes' })
    expect(psalm?.resumo).not.toContain('Vulgata')
    expect(psalm?.porque).toContain('salmo 120 na numeração da Vulgata')
  })

  it('não inventa página para o que não existe', () => {
    expect(prayerPage({ id: 'constructor', titulo: 'x' })).toBeUndefined()
    expect(guidedPage('toString')).toBeUndefined()
  })

  it('tem pintura para toda oração guiada que abre como página', () => {
    const guided = [...GUIDED_PRAYERS, ...SPECIALS.flatMap(({ guiadas }) => guiadas)].filter(({ naMesa }) => !naMesa)
    for (const { id } of guided) expect(guidedPage(id), id).toBeDefined()
  })
})

describe('as datas de cada oração', () => {
  it('só viram linha do tempo quando são ao menos duas, sem repetir a explicação', () => {
    const dated = SINGLE.filter(({ marcos }) => marcos)
    expect(dated.length).toBeGreaterThan(4)
    for (const { id, marcos = [], porque } of dated) {
      expect(marcos.length, id).toBeGreaterThan(1)
      expect(new Set(marcos.map(({ quando }) => quando)).size, id).toBe(marcos.length)
      for (const { quando, texto } of marcos) {
        expect(copyProblems(texto, { min: 15, max: 220 }), `${id} ${quando}`).toEqual([])
        expect(porque, id).not.toContain(texto)
      }
    }
  })
})
