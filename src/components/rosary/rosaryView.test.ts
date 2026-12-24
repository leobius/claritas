import { describe, expect, it } from 'vitest'
import { mysteryArt } from '../../content/learn/mysteryArt'
import { rosaryWalk } from '../../content/learn/rosaryWalk'
import { ROSARY_MYSTERIES } from '../../prayers'
import { decadeWalk, placeAt } from '../../livingRosary/places'
import { DECADE_PARTS, decadeView, PARTS, placeName, rosaryView, stopTitle } from './rosaryView'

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

  it('só as Ave-Marias contadas mostram as contas, que decidem o toque leve ou forte', () => {
    expect(rosaryView(WALK, at('Ave-Maria 1 de 10')).beads).toBeDefined()
    expect(rosaryView(WALK, at('Glória ao Pai', 10)).beads).toBeUndefined()
    expect(rosaryView(WALK, at('Primeiro mistério gozoso')).beads).toBeUndefined()
  })

  it('diz onde a pessoa está, sem repetir o anúncio do mistério', () => {
    expect(placeName(WALK[at('Ave-Maria 4 de 10', at('Segundo mistério gozoso'))])).toBe('2º mistério · Ave-Maria 4 de 10')
    expect(placeName(WALK[at('Primeiro mistério gozoso')])).toBe('')
    expect(placeName(WALK[1])).toBe('Creio')
  })

  it('diz em que mistério parou', () => {
    expect(stopTitle(WALK, 2)).toBe('Começo do terço')
    expect(stopTitle(WALK, at('Ave-Maria 3 de 10', at('Terceiro mistério gozoso')))).toBe('Terceiro mistério gozoso')
    expect(stopTitle(WALK, at('Salve-Rainha'))).toBe('Fim do terço')
  })

  it('uma dezena sozinha fica na pintura do seu mistério do começo ao fim', () => {
    const place = placeAt(18)
    if (!place) throw new Error('lugar 18')
    const walk = decadeWalk(place)
    const views = walk.map((_, index) => decadeView(walk, index))
    expect(new Set(views.map(({ mystery }) => mystery))).toEqual(new Set([2]))
    expect(new Set(views.map(({ part }) => part)).size).toBe(DECADE_PARTS)
    expect(views.filter(({ beads }) => beads)).toHaveLength(10)
  })

  it('cada mistério tem uma pintura', () => {
    const missing = ROSARY_MYSTERIES.flatMap((set) => set.misterios.flatMap((mystery, index) => (mysteryArt(set.id, index) ? [] : [mystery.titulo])))
    expect(missing).toEqual([])
  })
})
