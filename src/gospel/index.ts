import type { SituationId, TraitId } from '../saints/encontros/types'
import type { GospelEncounter } from './types'

const MODULES = import.meta.glob<{ readonly default: readonly GospelEncounter[] }>('./data/*.ts', { eager: true })

export const GOSPEL_ENCOUNTERS: readonly GospelEncounter[] = Object.values(MODULES).flatMap((module) => module.default)

export function gospelEncounterById(id: string): GospelEncounter | undefined {
  return GOSPEL_ENCOUNTERS.find((encounter) => encounter.id === id)
}

export function gospelFor(door: SituationId | TraitId): GospelEncounter | undefined {
  return GOSPEL_ENCOUNTERS.find((encounter) => encounter.situacoes.some((situation) => situation === door))
}
