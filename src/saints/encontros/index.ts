import { SITUATION_DOORS, TRAIT_DOORS } from './doors'
import { SITUATION_IDS, type Door, type EncounterCover, type EncounterStory, type SaintGroupId, type SituationId, type TraitId } from './types'

export type DoorId = SituationId | TraitId

export interface DoorMatch {
  readonly cover: EncounterCover
  readonly fato: string
}

const COVER_MODULES = import.meta.glob<{ readonly default: readonly EncounterCover[] }>('./capas/*.ts', { eager: true })
const DOORS: readonly Door<DoorId>[] = [...SITUATION_DOORS, ...TRAIT_DOORS]

export const COVERS: readonly EncounterCover[] = Object.values(COVER_MODULES).flatMap((module) => module.default)

const UNPUBLISHED: ReadonlySet<SituationId> = new Set(['me-machucaram'])

export const PUBLISHED_SITUATIONS: readonly SituationId[] = SITUATION_IDS.filter((id) => !UNPUBLISHED.has(id))

const BY_ID: ReadonlyMap<string, EncounterCover> = new Map(COVERS.map((cover) => [cover.id, cover]))

export function coverOf(id: string): EncounterCover | undefined {
  return BY_ID.get(id)
}

export function isSituation(id: string): id is SituationId {
  return (SITUATION_IDS as readonly string[]).includes(id)
}

export function doorOf(id: string): Door<DoorId> | undefined {
  return DOORS.find((door) => door.id === id)
}

export function matchesFor(id: DoorId): readonly DoorMatch[] {
  const matches = COVERS.flatMap((cover): DoorMatch[] => {
    const found = [...cover.situacoes, ...cover.jeitos].find((fact) => fact.id === id)
    return found ? [{ cover, fato: found.fato }] : []
  })
  const chosen = doorOf(id)?.primeiros ?? []
  const first = chosen.flatMap((saintId) => matches.filter((match) => match.cover.id === saintId))
  return [...first, ...matches.filter((match) => !first.includes(match))]
}

export function coversInGroup(id: SaintGroupId): readonly EncounterCover[] {
  return COVERS.filter((cover) => cover.grupos.includes(id))
}

let stories: Promise<ReadonlyMap<string, EncounterStory>> | undefined

export function loadStories(): Promise<ReadonlyMap<string, EncounterStory>> {
  stories ??= import('./stories').then(
    (module) => module.STORIES,
    (error: unknown) => {
      stories = undefined
      throw error
    },
  )
  return stories
}
