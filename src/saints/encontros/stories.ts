import type { EncounterStory } from './types'

const STORY_MODULES = import.meta.glob<{ readonly default: readonly EncounterStory[] }>('./historias/*.ts', { eager: true })

export const STORIES: ReadonlyMap<string, EncounterStory> = new Map(
  Object.values(STORY_MODULES).flatMap((module) => module.default).map((story) => [story.id, story]),
)
