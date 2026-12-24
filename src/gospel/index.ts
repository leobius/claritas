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

const READ_BY_HER: ReadonlySet<string> = new Set(['marta-e-maria', 'a-mulher-do-perfume', 'madalena-no-jardim', 'samaritana', 'filha-de-jairo'])

/** O nome da gravação de cada oração. Nos encontros com mulheres, quem lê é a voz de mulher. */
export const PRAYER_RECORDINGS: Readonly<Record<string, string>> = Object.fromEntries(
  GOSPEL_ENCOUNTERS.map(({ id, oracao }) => [READ_BY_HER.has(id) ? `jesus-${id}-ela` : `jesus-${id}`, oracao]),
)

export function recordedPrayer(text: string): string | undefined {
  return Object.keys(PRAYER_RECORDINGS).find((name) => PRAYER_RECORDINGS[name] === text)
}
