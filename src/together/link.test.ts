import { describe, expect, it } from 'vitest'
import { gatheringFrom, linkFor, REASON_MAX, TOGETHER_URL } from './link'
import type { Gathering } from './types'

const EVERY_KIND: readonly Gathering[] = [
  { tipo: 'rosario', grupo: 'Crisma 2027', lugar: 7, de: 'Ana' },
  { tipo: 'novena', novena: 'sao-jose', inicio: '2027-03-10', de: 'Ana' },
  { tipo: 'terco', dia: '2027-01-08', hora: '21:30', de: 'João Pedro' },
  { tipo: 'pedido', motivo: 'pela prova de sexta & pela minha avó', de: 'Zé' },
  { tipo: 'missa', igreja: '65e2e2461c', dia: '2027-01-10', hora: '19:00', de: '' },
]

function withFragment(fragment: string): string {
  return `${TOGETHER_URL}#${fragment}`
}

describe('link para rezar junto', () => {
  it.each(EVERY_KIND)('vai e volta sem perder nada: $tipo', (gathering) => {
    expect(gatheringFrom(linkFor(gathering))).toEqual(gathering)
  })

  it('leva tudo depois do #, que o navegador nunca manda a servidor', () => {
    const url = new URL(linkFor(EVERY_KIND[3]))
    expect(url.search).toBe('')
    expect(url.pathname).toBe('/claritas/junto')
    expect(url.hash).not.toBe('')
  })

  it('não tem espaço, para o WhatsApp não cortar o link', () => {
    for (const gathering of EVERY_KIND) expect(linkFor(gathering)).not.toMatch(/\s/)
  })

  it('recusa endereço de outro site ou de outra página', () => {
    const fragment = new URL(linkFor(EVERY_KIND[0])).hash
    expect(gatheringFrom(`https://exemplo.com/claritas/junto${fragment}`)).toBeUndefined()
    expect(gatheringFrom(`http://leobius.com.br/claritas/junto${fragment}`)).toBeUndefined()
    expect(gatheringFrom(`https://leobius.com.br/claritas/privacidade${fragment}`)).toBeUndefined()
    expect(gatheringFrom('isto não é um link')).toBeUndefined()
  })

  it.each([
    ['sem nada', ''],
    ['tipo desconhecido', 't=festa'],
    ['novena com código estranho', 't=novena&o=../../x&d=2027-03-10'],
    ['data que não existe', 't=novena&o=sao-jose&d=2027-02-30'],
    ['hora que não existe', 't=terco&d=2027-01-08&h=25:00'],
    ['Missa com código de Igreja estranho', 't=missa&i=<b>&d=2027-01-10&h=19:00'],
    ['pedido vazio', 't=pedido'],
    ['lugar que não existe no Rosário', 't=rosario&g=Crisma&l=21'],
    ['Rosário sem lugar', 't=rosario&g=Crisma'],
  ])('recusa convite estragado: %s', (_, fragment) => {
    expect(gatheringFrom(withFragment(fragment))).toBeUndefined()
  })

  it('corta nome e motivo compridos e tira quebras de linha', () => {
    const long = gatheringFrom(withFragment(`t=pedido&m=${'a%0A'.repeat(400)}&n=${'b'.repeat(200)}`))
    expect(long).toMatchObject({ tipo: 'pedido' })
    if (long?.tipo !== 'pedido') return
    expect(long.motivo.length).toBeLessThanOrEqual(REASON_MAX)
    expect(long.motivo).not.toContain('\n')
    expect(long.de.length).toBeLessThanOrEqual(40)
  })

  it('aceita a barra no fim do endereço', () => {
    const { hash } = new URL(linkFor(EVERY_KIND[0]))
    expect(gatheringFrom(`${TOGETHER_URL}/${hash}`)).toEqual(EVERY_KIND[0])
  })

  it('aceita Missa sem código, para quem escreveu o nome da paróquia à mão', () => {
    const invite: Gathering = { tipo: 'missa', igreja: '', dia: '2027-01-10', hora: '19:00', de: 'Ana' }
    expect(gatheringFrom(linkFor(invite))).toEqual(invite)
  })
})
