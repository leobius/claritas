import { liturgicalDay } from '../liturgy/calendar'
import { fromIsoKey } from '../liturgy/dates'
import type { LiturgicalColor } from '../liturgy/types'
import type { PathScene } from './types'

const WEARS_THE_DAY: ReadonlySet<PathScene> = new Set<PathScene>(['altar', 'comunhao', 'leitura', 'nave', 'porta', 'saida', 'confissao'])
const FOLDER: Readonly<Record<LiturgicalColor, string>> = { verde: 'verde', roxo: 'roxo', rosa: 'rosa', branco: 'branco', vermelho: 'vermelho', preto: 'roxo' }

export function sceneFile(scene: PathScene, dayKey: string): string {
  if (!WEARS_THE_DAY.has(scene)) return `/imagens/cenas/${scene}.webp`
  return `/imagens/cenas/${FOLDER[liturgicalDay(fromIsoKey(dayKey)).color]}/${scene}.webp`
}
