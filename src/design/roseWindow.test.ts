import { describe, expect, it } from 'vitest'
import { addDays, fromIsoKey, isoKey } from '../liturgy/dates'
import { petalPath, rosePieces } from './roseWindow'

describe('rosácea do dia', () => {
  it('é sempre a mesma no mesmo dia', () => {
    expect(rosePieces('2027-01-19', 'verde')).toEqual(rosePieces('2027-01-19', 'verde'))
  })

  it('muda de um dia para o outro ao longo do mês', () => {
    const days = Array.from({ length: 30 }, (_, i) => isoKey(addDays(fromIsoKey('2027-01-01'), i)))
    expect(new Set(days.map((key) => JSON.stringify(rosePieces(key, 'verde')))).size).toBeGreaterThan(8)
  })

  it('não gera número inválido em nenhum traço', () => {
    const paths = rosePieces('2027-03-28', 'branco').map((piece) => piece.path)
    expect(paths.join(' ')).not.toMatch(/NaN|Infinity|undefined/)
    expect(petalPath(10, 20, 0, 0.3)).toMatch(/^M .* Z$/)
  })
})
