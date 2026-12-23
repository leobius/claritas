import { describe, expect, it } from 'vitest'
import { mysteryArt } from '../../content/learn/mysteryArt'
import { rosaryWalk } from '../../content/learn/rosaryWalk'
import { ROSARY_MYSTERIES } from '../../prayers'
import { PARTS, rosaryView, touchFor } from './rosaryView'

const WALK = rosaryWalk(ROSARY_MYSTERIES[0])
const at = (title: string, from = 0) => WALK.findIndex((step, index) => index >= from && step.titulo === title)

describe('rezar o terço conta por conta', () => {
  it('começa na abertura, passa pelas cinco dezenas e termina na Salve-Rainha', () => {
    expect(rosaryView(WALK, 0)).toEqual({ part: 0, mystery: 0, beads: undefined })
    expect(rosaryView(WALK, at('Ave-Maria 3 de 10'))).toEqual({ part: 1, mystery: 0, beads: { current: 3, total: 10 } })
    expect(rosaryView(WALK, at('Salve-Rainha')).part).toBe(PARTS - 1)
    const parts = WALK.map((_, index) => rosaryView(WALK, index).part)
    expect(parts).toEqual([...parts].sort((a, b) => a - b))
    expect(new Set(parts).size).toBe(PARTS)
  })

  it('o toque das Ave-Marias é leve, e o das outras orações é mais forte', () => {
    expect(touchFor(WALK, at('Ave-Maria 1 de 10'))).toBe('conta')
    expect(touchFor(WALK, at('Glória ao Pai', 10))).toBe('dezena')
    expect(touchFor(WALK, at('Primeiro mistério gozoso'))).toBe('dezena')
  })

  it('cada mistério tem uma pintura', () => {
    const missing = ROSARY_MYSTERIES.flatMap((set) => set.misterios.flatMap((mystery, index) => (mysteryArt(set.id, index) ? [] : [mystery.titulo])))
    expect(missing).toEqual([])
  })
})
