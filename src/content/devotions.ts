import { FIXED_CELEBRATIONS } from '../liturgy/fixed'
import { movableCelebrations } from '../liturgy/movable'
import type { Celebration } from '../liturgy/types'
import { saintForCelebration, SAINTS } from '../saints'
import { IMAGES, type ArtImage } from './images'

export interface DevotionOption {
  readonly id: string
  readonly nome: string
  readonly arte?: ArtImage
  readonly saintId?: string
}

const REFERENCE_YEAR = 2027

function optionOf(celebration: Celebration): DevotionOption {
  return {
    id: celebration.id,
    nome: celebration.name.split(',')[0],
    arte: IMAGES[celebration.id],
    saintId: saintForCelebration(celebration.id)?.id,
  }
}

function buildOptions(): readonly DevotionOption[] {
  const all = [...FIXED_CELEBRATIONS, ...movableCelebrations(REFERENCE_YEAR).map((dated) => dated.celebration)]
  const saintIds = new Set(SAINTS.flatMap((saint) => saint.celebrationIds))
  const chosen = all.filter((c) => (IMAGES[c.id] && c.kind !== 'tempo') || saintIds.has(c.id))
  const unique = chosen.filter((c, index) => chosen.findIndex((other) => other.id === c.id) === index)
  const options = unique.map(optionOf)
  return [...options.filter((o) => o.saintId), ...options.filter((o) => !o.saintId)]
}

export const DEVOTION_OPTIONS: readonly DevotionOption[] = buildOptions()

export function devotionById(id: string | null): DevotionOption | undefined {
  return id ? DEVOTION_OPTIONS.find((option) => option.id === id) : undefined
}
