import { describe, expect, it } from 'vitest'
import { PRAYERS } from '../prayers'
import { INVITES } from '../share/invites'
import { copyProblems } from '../text/copyCheck'
import { PATHS, pathById } from '.'
import type { PathTarget } from './types'

const PRAYER_IDS = new Set(PRAYERS.map((prayer) => prayer.id))
const INVITE_IDS = new Set(INVITES.map((invite) => invite.id))

function targetExists(target: PathTarget): boolean {
  if (target.tipo === 'caminho') return pathById(target.id) !== undefined
  if (target.tipo === 'convite') return INVITE_IDS.has(target.id)
  if (target.tipo === 'pagina' && target.page.kind === 'oracao') return PRAYER_IDS.has(target.page.id)
  return true
}

describe('caminhos de uma ideia por tela', () => {
  it('cada caminho existe uma vez, com fontes e poucas telas', () => {
    const ids = PATHS.map((path) => path.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const path of PATHS) {
      expect(path.fontes.length, path.id).toBeGreaterThan(0)
      expect(path.passos.length, path.id).toBeGreaterThanOrEqual(3)
      expect(path.passos.length, path.id).toBeLessThanOrEqual(12)
      expect(path.fim.acoes.length, path.id).toBeGreaterThanOrEqual(1)
      expect(path.fim.acoes.length, path.id).toBeLessThanOrEqual(3)
    }
  })

  it('textos curtos, claros e no padrão da casa', () => {
    const problems = PATHS.flatMap((path) => [
      ...copyProblems(path.titulo, { min: 4, max: 34 }),
      ...copyProblems(path.chamada, { min: 12, max: 70 }),
      ...copyProblems(path.abertura.titulo, { min: 6, max: 70 }),
      ...copyProblems(path.abertura.texto, { min: 20, max: 200 }),
      ...copyProblems(path.fim.titulo, { min: 4, max: 70 }),
      ...copyProblems(path.fim.texto, { min: 10, max: 200 }),
      ...path.fim.acoes.flatMap((action) => copyProblems(action.rotulo, { min: 3, max: 32 })),
      ...path.passos.flatMap((step) => [
        ...copyProblems(step.titulo, { min: 4, max: 64 }),
        ...copyProblems(step.texto, { min: 20, max: 240 }),
        ...(step.dizer ? copyProblems(step.dizer, { min: 3, max: 170 }) : []),
        ...(step.nota ? copyProblems(step.nota, { min: 8, max: 190 }) : []),
      ]),
    ])
    expect(problems).toEqual([])
  })

  it('todo botão do fim leva a um lugar que existe', () => {
    const broken = PATHS.flatMap((path) => path.fim.acoes.filter((action) => !targetExists(action.leva)).map((action) => `${path.id}: ${action.rotulo}`))
    expect(broken).toEqual([])
  })
})
