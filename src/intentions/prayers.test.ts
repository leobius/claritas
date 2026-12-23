import { describe, expect, it } from 'vitest'
import { copyProblems } from '../text/copyCheck'
import { INTENTION_PRAYERS } from './prayers'
import type { IntentionKind } from './types'

const KINDS: readonly IntentionKind[] = ['querida', 'longe', 'doente', 'triste', 'briga', 'partiu']

describe('rezar por alguém', () => {
  it('há uma oração para cada motivo, e todas dizem o nome da pessoa', () => {
    expect(INTENTION_PRAYERS.map((prayer) => prayer.id)).toEqual(KINDS)
    for (const prayer of INTENTION_PRAYERS) expect(prayer.oracao, prayer.id).toContain('{nome}')
  })

  it('textos no padrão da casa', () => {
    const problems = INTENTION_PRAYERS.flatMap((prayer) => [
      ...copyProblems(prayer.rotulo, { min: 6, max: 34 }),
      ...copyProblems(prayer.oracao, { min: 40, max: 320 }),
      ...copyProblems(prayer.gesto, { min: 20, max: 160 }),
    ])
    expect(problems).toEqual([])
  })
})
