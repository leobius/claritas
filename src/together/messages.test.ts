import { describe, expect, it } from 'vitest'
import { copyProblems } from '../text/copyCheck'
import { linkFor } from './link'
import { dayWithHour, messageFor } from './messages'
import type { Gathering } from './types'

const TODAY = '2026-12-23'

const INVITES: readonly (readonly [Gathering, readonly string[]])[] = [
  [{ tipo: 'rosario', grupo: 'Crisma 2027', lugar: 3, de: 'Ana' }, ['Rosário Vivo', 'Crisma 2027', '3º mistério gozoso', 'O Nascimento de Jesus em Belém', 'dez Ave-Marias']],
  [{ tipo: 'terco', dia: '2026-12-24', hora: '21:00', de: 'Ana' }, ['terço', 'amanhã, às 21h']],
  [{ tipo: 'novena', novena: 'novena-espirito-santo', inicio: '2027-05-07', de: 'Ana' }, ['Novena', 'nove dias', '7 de maio']],
  [{ tipo: 'pedido', motivo: 'minha avó vai operar', de: 'Ana' }, ['Reza por mim?', 'minha avó vai operar']],
  [{ tipo: 'missa', igreja: '65e2e2461c', dia: '2026-12-27', hora: '10:00', de: 'Ana' }, ['domingo, 27 de dezembro, às 10h', 'Igreja de São José', 'na porta']],
]

describe('mensagens para chamar alguém', () => {
  it.each(INVITES)('diz tudo sem precisar do aplicativo: %o', (gathering, expected) => {
    const text = messageFor(gathering, { todayKey: TODAY, igreja: 'Igreja de São José' })
    for (const part of expected) expect(text).toContain(part)
    expect(text.endsWith(linkFor(gathering))).toBe(true)
  })

  it.each(INVITES)('segue as regras de escrita: %o', (gathering) => {
    const lines = messageFor(gathering, { todayKey: TODAY, igreja: 'Igreja de São José' }).split('\n').filter((line) => line !== '' && !line.startsWith('https'))
    expect(lines.flatMap((line) => copyProblems(line, { max: 240 }))).toEqual([])
  })

  it('fala hoje e amanhã como a gente fala', () => {
    expect(dayWithHour('2026-12-23', '21:30', TODAY)).toBe('hoje, às 21h30')
    expect(dayWithHour('2026-12-24', '01:00', TODAY)).toBe('amanhã, à 1h')
    expect(dayWithHour('2026-12-25', '12:00', TODAY)).toBe('sexta-feira, 25 de dezembro, às 12h')
  })
})
