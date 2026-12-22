import { FIXED_CELEBRATIONS } from '../liturgy/fixed'
import { shortCelebrationName } from '../liturgy/format'
import { movableCelebrations } from '../liturgy/movable'
import { MONTH_NAMES } from '../liturgy/titles'
import type { Celebration } from '../liturgy/types'
import { SAINTS } from '../saints'
import type { Saint } from '../saints/types'
import { ART_GRANDES_FESTAS } from './art/grandes-festas'
import { IMAGES, type ArtImage } from './images'

export interface DevotionOption {
  readonly id: string
  readonly nome: string
  readonly dataFesta: string
  readonly subtitulo?: string
  readonly padroeiro?: string
  readonly arte?: ArtImage
  readonly saintId?: string
}

const REFERENCE_YEAR = 2027
const LORD_DEVOTIONS: ReadonlySet<string> = new Set(['sagrado-coracao', 'divina-misericordia'])

function fromSaint(saint: Saint): DevotionOption {
  const id = saint.celebrationIds[0] ?? saint.id
  return {
    id,
    nome: saint.nome,
    dataFesta: saint.dataFesta,
    subtitulo: saint.subtitulo,
    padroeiro: saint.padroeiro,
    arte: IMAGES[saint.id] ?? IMAGES[id],
    saintId: saint.id,
  }
}

function fromCelebration(celebration: Celebration & { readonly month?: number; readonly day?: number }): DevotionOption {
  const dataFesta = celebration.month && celebration.day ? `${celebration.day} de ${MONTH_NAMES[celebration.month - 1]}` : 'data móvel'
  return { id: celebration.id, nome: shortCelebrationName(celebration.name), dataFesta, arte: IMAGES[celebration.id] }
}

function buildOptions(): readonly DevotionOption[] {
  const saints = SAINTS.map(fromSaint)
  const covered = new Set([...SAINTS.flatMap((s) => s.celebrationIds), ...saints.map((o) => o.id)])
  const celebrations = [...FIXED_CELEBRATIONS, ...movableCelebrations(REFERENCE_YEAR).map((d) => d.celebration)]
    .filter((c) => IMAGES[c.id] && c.kind !== 'tempo' && !covered.has(c.id))
    .filter((c) => !(c.id in ART_GRANDES_FESTAS) || c.kind === 'maria' || LORD_DEVOTIONS.has(c.id))
    .filter((c, index, all) => all.findIndex((other) => other.id === c.id) === index)
    .map(fromCelebration)
  return [...saints, ...celebrations]
}

export const DEVOTION_OPTIONS: readonly DevotionOption[] = buildOptions()

export function devotionById(id: string | null): DevotionOption | undefined {
  return id ? DEVOTION_OPTIONS.find((option) => option.id === id) : undefined
}

export function devotionSearchFields(option: DevotionOption): readonly string[] {
  return [option.nome, option.subtitulo ?? '', option.dataFesta, option.padroeiro ?? '']
}
